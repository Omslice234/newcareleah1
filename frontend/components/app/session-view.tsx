'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useAgent, useSessionContext } from '@livekit/components-react';
import type { AppConfig } from '@/app-config';
import { AvatarPanel } from '@/components/app/avatar-panel';
import { IntakeForm } from '@/components/app/intake-form';
import { useRpcHandlers } from '@/hooks/useRpcHandlers';
import { EMPTY_FORM_DATA, type IntakeFormData } from '@/lib/form-fields';

interface SessionViewProps {
  appConfig: AppConfig;
}

const POST_SUBMIT_FALLBACK_MS = 90_000;

export const SessionView = ({
  appConfig,
  ref,
  className,
  style,
  ...props
}: React.ComponentProps<'section'> & SessionViewProps) => {
  void appConfig;

  const { end, room, isConnected } = useSessionContext();
  const agent = useAgent();

  const [formData, setFormData] =
    useState<IntakeFormData>(EMPTY_FORM_DATA);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const hasSpokenRef = useRef(false);

  useEffect(() => {
    if (!isSubmitted) return;

    const fallbackTimer = setTimeout(() => {
      end();
    }, POST_SUBMIT_FALLBACK_MS);

    return () => clearTimeout(fallbackTimer);
  }, [isSubmitted, end]);

  useEffect(() => {
    if (!isSubmitted) return;

    if (agent.isFinished) {
      end();
      return;
    }

    if (agent.state === 'speaking') {
      hasSpokenRef.current = true;
    }

    if (hasSpokenRef.current && agent.state !== 'speaking') {
      end();
    }
  }, [isSubmitted, agent.state, agent.isFinished, end]);

  useRpcHandlers({
    room,
    isConnected,
    formData,
    setFormData,
    setIsSubmitted,
  });

  return (
    <section
      {...props}
      ref={ref}
      className={[
        'relative flex h-full min-h-0 w-full flex-col overflow-y-auto bg-background md:overflow-hidden',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        zIndex: 'var(--app-z-session)',
        ...style,
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-5 p-4 sm:p-6 md:min-h-0 md:flex-row lg:gap-6 lg:p-8">
        <div className="flex w-full shrink-0 flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:min-h-0 md:w-[42%] lg:w-[44%]">
          <div className="shrink-0 border-b border-border px-5 py-4">
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              Your conversation
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Speak naturally with Leah.
            </p>
          </div>

          <div className="md:min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain">
            <AvatarPanel />
          </div>
        </div>

        <div className="flex shrink-0 flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:min-h-0 md:min-w-0 md:flex-1 md:shrink">
          <div className="md:min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain">
            <IntakeForm
              formData={formData}
              onFormDataChange={setFormData}
              isSubmitted={isSubmitted}
              onSubmit={() => setIsSubmitted(true)}
              className="min-h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};