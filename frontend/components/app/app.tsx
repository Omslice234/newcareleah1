'use client';

import { useMemo, useState } from 'react';
import { TokenSource } from 'livekit-client';
import { useSession } from '@livekit/components-react';
import { WarningIcon } from '@phosphor-icons/react/dist/ssr';
import type { AppConfig } from '@/app-config';
import { AgentSessionProvider } from '@/components/agents-ui/agent-session-provider';
import { StartAudioButton } from '@/components/agents-ui/start-audio-button';
import { ViewController } from '@/components/app/view-controller';
import { Toaster } from '@/components/ui/sonner';
import { useAgentErrors } from '@/hooks/useAgentErrors';
import { useDebugMode } from '@/hooks/useDebug';
import {
  DEFAULT_LANGUAGE,
  type LanguageCode,
} from '@/lib/languages';

const IN_DEVELOPMENT = process.env.NODE_ENV !== 'production';

function AppSetup() {
  useDebugMode({ enabled: IN_DEVELOPMENT });
  useAgentErrors();

  return null;
}

interface AppProps {
  appConfig: AppConfig;
}

export function App({ appConfig }: AppProps) {
  const [language, setLanguage] =
    useState<LanguageCode>(DEFAULT_LANGUAGE);

  const tokenSource = useMemo(() => {
    const customEndpoint =
      process.env.NEXT_PUBLIC_CONN_DETAILS_ENDPOINT?.trim();

    if (customEndpoint) {
      return TokenSource.endpoint(customEndpoint, {
        headers: {
          'X-Sandbox-Id': appConfig.sandboxId ?? '',
        },
      });
    }

    return TokenSource.endpoint('/api/connection-details');
  }, [appConfig.sandboxId]);

  const sessionOptions = useMemo(
    () => ({
      ...(appConfig.agentName
        ? { agentName: appConfig.agentName }
        : {}),
      agentMetadata: JSON.stringify({ language }),
    }),
    [appConfig.agentName, language]
  );

  const session = useSession(tokenSource, sessionOptions);

  return (
    <AgentSessionProvider session={session}>
      <AppSetup />

      <main className="flex min-h-dvh flex-col bg-background pt-[calc(var(--app-top-strip-height)+env(safe-area-inset-top))]">
        <div className="flex min-h-[calc(100dvh-var(--app-top-strip-height)-env(safe-area-inset-top))] flex-1 flex-col justify-center [&>section]:h-[calc(100dvh-var(--app-top-strip-height)-env(safe-area-inset-top))] [&>section]:flex-none">
          <ViewController
            appConfig={appConfig}
            language={language}
            onLanguageChange={setLanguage}
          />
        </div>
      </main>

      <StartAudioButton label="Enable audio" />

      <Toaster
        icons={{
          warning: <WarningIcon weight="bold" />,
        }}
        position="top-center"
        className="toaster group"
        style={
          {
            '--normal-bg': 'var(--popover)',
            '--normal-text': 'var(--popover-foreground)',
            '--normal-border': 'var(--border)',
          } as React.CSSProperties
        }
      />
    </AgentSessionProvider>
  );
}