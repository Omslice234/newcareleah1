'use client';

import { ParticipantKind, Track } from 'livekit-client';
import {
  VideoTrack,
  useParticipantTracks,
  useRemoteParticipants,
  useSessionContext,
  useVoiceAssistant,
} from '@livekit/components-react';
import { AgentControlBar } from '@/components/agents-ui/agent-control-bar';
import { cn } from '@/lib/shadcn/utils';

interface AvatarPanelProps {
  className?: string;
}

export function AvatarPanel({ className }: AvatarPanelProps) {
  const { agent, state } = useVoiceAssistant();
  const { isConnected } = useSessionContext();
  const remoteParticipants = useRemoteParticipants();

  const worker = remoteParticipants.find(
    (participant) =>
      participant.kind === ParticipantKind.AGENT &&
      participant.attributes['lk.publish_on_behalf'] === agent?.identity
  );

  const agentTracks = useParticipantTracks(
    [Track.Source.Camera, Track.Source.ScreenShare],
    agent?.identity
  );

  const workerTracks = useParticipantTracks(
    [Track.Source.Camera, Track.Source.ScreenShare],
    worker?.identity
  );

  const trackRef =
    workerTracks.find((track) => track.source === Track.Source.Camera) ??
    workerTracks.find((track) => track.source === Track.Source.ScreenShare) ??
    agentTracks.find((track) => track.source === Track.Source.Camera) ??
    agentTracks.find((track) => track.source === Track.Source.ScreenShare);

  const videoWidth = trackRef?.publication.dimensions?.width ?? 0;
  const videoHeight = trackRef?.publication.dimensions?.height ?? 0;

  let statusText = 'Connecting';
  let statusStyle = 'bg-muted-foreground';

  if (!isConnected) {
    statusText = 'Disconnected';
  } else if (state === 'speaking') {
    statusText = 'Leah is speaking';
    statusStyle = 'bg-violet-500 motion-safe:animate-pulse';
  } else if (state === 'listening') {
    statusText = 'Listening to you';
    statusStyle = 'bg-emerald-500';
  } else if (state === 'thinking') {
    statusText = 'Preparing a response';
    statusStyle = 'bg-amber-500 motion-safe:animate-pulse';
  } else if (state === 'idle') {
    statusText = 'Ready';
    statusStyle = 'bg-violet-400';
  }

  return (
    <div
      className={cn(
        'flex min-h-0 flex-col gap-5 p-4 sm:p-5',
        className
      )}
    >
      <div className="relative mx-auto flex aspect-square w-full max-w-xl shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#17131f] shadow-inner">
        {trackRef ? (
          <VideoTrack
            width={videoWidth}
            height={videoHeight}
            trackRef={trackRef}
            className="size-full object-cover"
          />
        ) : (
          <div
            role="status"
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            {isConnected && (
              <span
                aria-hidden="true"
                className="size-9 rounded-full border-2 border-violet-300/20 border-t-violet-300 motion-safe:animate-spin"
              />
            )}

            <p className="text-sm text-violet-100/80">
              {isConnected
                ? 'Waiting for avatar video…'
                : 'The conversation is disconnected.'}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 px-1">
        <div>
          <p className="text-base font-semibold tracking-tight text-foreground">
            Leah
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            AI intake assistant
          </p>
        </div>

        <div
          role="status"
          className="flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-2 text-xs font-medium text-foreground"
        >
          <span
            aria-hidden="true"
            className={cn('size-2 shrink-0 rounded-full', statusStyle)}
          />
          {statusText}
        </div>
      </div>

      <div className="mt-auto border-t border-border pt-4">
        <AgentControlBar
          variant="livekit"
          isConnected={isConnected}
          controls={{
            microphone: true,
            leave: true,
            camera: false,
            screenShare: false,
            chat: false,
          }}
          className="mx-auto w-full max-w-xl shrink-0"
        />
      </div>
    </div>
  );
}