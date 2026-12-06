import { NextResponse } from 'next/server';
import {
  AccessToken,
  type AccessTokenOptions,
  type VideoGrant,
} from 'livekit-server-sdk';
import { RoomConfiguration } from '@livekit/protocol';
import {
  DEFAULT_LANGUAGE,
  isLanguageCode,
} from '@/lib/languages';

type ConnectionDetails = {
  serverUrl: string;
  roomName: string;
  participantName: string;
  participantToken: string;
};

type ConnectionRequest = {
  room_config?: {
    agents?: Array<{
      agent_name?: unknown;
      metadata?: unknown;
    }>;
  };
};

const API_KEY = process.env.LIVEKIT_API_KEY;
const API_SECRET = process.env.LIVEKIT_API_SECRET;
const LIVEKIT_URL = process.env.LIVEKIT_URL;

export const revalidate = 0;

class InvalidRequestError extends Error {}

function getAgentMetadata(rawMetadata: unknown): string {
  let metadata: Record<string, unknown> = {};

  if (
    rawMetadata !== undefined &&
    rawMetadata !== null &&
    rawMetadata !== ''
  ) {
    if (typeof rawMetadata !== 'string') {
      throw new InvalidRequestError(
        'Agent metadata must be a JSON string.'
      );
    }

    let parsed: unknown;

    try {
      parsed = JSON.parse(rawMetadata);
    } catch {
      throw new InvalidRequestError(
        'Agent metadata contains invalid JSON.'
      );
    }

    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      Array.isArray(parsed)
    ) {
      throw new InvalidRequestError(
        'Agent metadata must contain a JSON object.'
      );
    }

    metadata = parsed as Record<string, unknown>;
  }

  const language = metadata.language ?? DEFAULT_LANGUAGE;

  if (!isLanguageCode(language)) {
    throw new InvalidRequestError(
      'Language must be en, fr, or ar.'
    );
  }

  return JSON.stringify({
    ...metadata,
    language,
  });
}

export async function POST(req: Request) {
  try {
    if (!LIVEKIT_URL) {
      throw new Error('LIVEKIT_URL is not defined');
    }

    if (!API_KEY) {
      throw new Error('LIVEKIT_API_KEY is not defined');
    }

    if (!API_SECRET) {
      throw new Error('LIVEKIT_API_SECRET is not defined');
    }

    const body: ConnectionRequest | null = await req.json();

    const requestedAgent =
      body?.room_config?.agents?.[0];

    const agentName =
      (typeof requestedAgent?.agent_name === 'string'
        ? requestedAgent.agent_name.trim()
        : '') || process.env.AGENT_NAME?.trim();

    if (!agentName) {
      throw new InvalidRequestError(
        'No agent name was provided. Set AGENT_NAME in frontend/.env.local to match your Python agent name.'
      );
    }

    const agentMetadata = getAgentMetadata(
      requestedAgent?.metadata
    );

    const participantName = 'user';

    const participantIdentity =
      `voice_assistant_user_${Math.floor(Math.random() * 10_000)}`;

    const roomName =
      `voice_assistant_room_${Math.floor(Math.random() * 10_000)}`;

    const participantToken = await createParticipantToken(
      {
        identity: participantIdentity,
        name: participantName,
      },
      roomName,
      agentName,
      agentMetadata
    );

    const data: ConnectionDetails = {
      serverUrl: LIVEKIT_URL,
      roomName,
      participantToken,
      participantName,
    };

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    if (error instanceof InvalidRequestError) {
      return new NextResponse(error.message, {
        status: 400,
      });
    }

    if (error instanceof SyntaxError) {
      return new NextResponse(
        'Request body contains invalid JSON.',
        {
          status: 400,
        }
      );
    }

    console.error('Error creating intake session:', error);

    return new NextResponse(
      'Unable to create the intake session.',
      {
        status: 500,
      }
    );
  }
}

function createParticipantToken(
  userInfo: AccessTokenOptions,
  roomName: string,
  agentName: string,
  agentMetadata: string
): Promise<string> {
  const at = new AccessToken(API_KEY, API_SECRET, {
    ...userInfo,
    ttl: '15m',
  });

  const grant: VideoGrant = {
    room: roomName,
    roomJoin: true,
    canPublish: true,
    canPublishData: true,
    canSubscribe: true,
  };

  at.addGrant(grant);

  at.roomConfig = new RoomConfiguration({
    agents: [
      {
        agentName,
        metadata: agentMetadata,
      },
    ],
  });

  return at.toJwt();
}