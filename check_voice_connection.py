"""Check the GPT-Live gateway handshake without starting an avatar or intake."""

import asyncio
import base64
import os
import re
import ssl
from importlib.metadata import version
from pathlib import Path
from urllib.parse import urlencode, urlsplit, urlunsplit

import aiohttp
import certifi
from dotenv import load_dotenv
from livekit.agents.inference._utils import (
    create_access_token,
    get_default_inference_url,
    get_inference_headers,
    resolve_credentials,
)


def safe_detail(value: object) -> str:
    text = str(value)
    for name in (
        "LIVEKIT_API_KEY", "LIVEKIT_API_SECRET",
        "LIVEKIT_INFERENCE_API_KEY", "LIVEKIT_INFERENCE_API_SECRET",
        "LIVEKIT_WORKER_TOKEN", "ANAM_API_KEY", "OPENAI_API_KEY",
    ):
        secret = os.getenv(name)
        if secret:
            text = text.replace(secret, "[redacted]")
    return re.sub(
        r"eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+",
        "[redacted token]", text,
    )[:4000]


def gateway_url(base_url: str) -> str:
    parts = urlsplit(base_url)
    scheme = {"ws": "http", "wss": "https"}.get(parts.scheme, parts.scheme)
    path = parts.path.rstrip("/")
    if not path.endswith("/live/sessions"):
        path += "/live/sessions"
    return urlunsplit((
        scheme, parts.netloc, path,
        urlencode({"model": "openai/gpt-live-1"}), "",
    ))


async def check_handshake(client, url: str, headers: dict[str, str]) -> int:
    async with client.get(url, headers=headers, allow_redirects=False) as response:
        print(f"VOICE_CHECK_STATUS={response.status}", flush=True)
        request_id = response.headers.get("x-request-id")
        if request_id:
            print("VOICE_CHECK_REQUEST_ID=" + safe_detail(request_id), flush=True)
        if response.status == 101:
            print("VOICE_CHECK_RESULT=The gateway accepted the voice connection.", flush=True)
            print("This checks the connection only, not speech playback or form tools.", flush=True)
            return 0
        body = await response.text(errors="replace")
        print("VOICE_CHECK_RESPONSE=" + safe_detail(body), flush=True)
        print("VOICE_CHECK_RESULT=The gateway rejected the connection.", flush=True)
        return 1


async def main() -> int:
    env_file = Path(__file__).resolve().parent / ".env.local"
    print("VOICE_CHECK_SDK=" + version("livekit-agents"), flush=True)
    if not env_file.is_file():
        print("VOICE_CHECK_ERROR=Put this file in the project root beside .env.local.")
        return 2

    load_dotenv(env_file)
    print("VOICE_CHECK_MODEL=openai/gpt-live-1", flush=True)
    print("This test does not start Anam or join an intake room.", flush=True)
    for name in ("LIVEKIT_INFERENCE_API_KEY", "LIVEKIT_INFERENCE_API_SECRET", "LIVEKIT_INFERENCE_URL"):
        print(f"{name}_OVERRIDE={'present' if os.getenv(name) else 'absent'}", flush=True)

    try:
        key, secret = resolve_credentials(None, None)
        headers = get_inference_headers()
        headers.update({
            "Authorization": "Bearer " + create_access_token(key, secret),
            "Connection": "Upgrade",
            "Upgrade": "websocket",
            "Sec-WebSocket-Version": "13",
            "Sec-WebSocket-Key": base64.b64encode(os.urandom(16)).decode("ascii"),
        })
        ssl_context = ssl.create_default_context(
            cafile=os.getenv("SSL_CERT_FILE") or certifi.where()
        )
        connector = aiohttp.TCPConnector(ssl=ssl_context)
        timeout = aiohttp.ClientTimeout(total=20, connect=10)
        async with aiohttp.ClientSession(connector=connector, timeout=timeout) as client:
            return await check_handshake(client, gateway_url(get_default_inference_url()), headers)
    except Exception as error:
        print("VOICE_CHECK_ERROR_TYPE=" + type(error).__name__, flush=True)
        print("VOICE_CHECK_ERROR=" + safe_detail(error), flush=True)
        return 2


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
