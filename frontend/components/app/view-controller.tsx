'use client';

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from 'motion/react';
import { useSessionContext } from '@livekit/components-react';
import type { AppConfig } from '@/app-config';
import { SessionView } from '@/components/app/session-view';
import { WelcomeView } from '@/components/app/welcome-view';
import type { LanguageCode } from '@/lib/languages';

const MotionWelcomeView = motion.create(WelcomeView);
const MotionSessionView = motion.create(SessionView);

interface ViewControllerProps {
  appConfig: AppConfig;
  language?: LanguageCode;
  onLanguageChange?: (language: LanguageCode) => void;
}

export function ViewController({
  appConfig,
  language,
  onLanguageChange,
}: ViewControllerProps) {
  const { isConnected, start } = useSessionContext();
  const reduceMotion = useReducedMotion();

  const welcomeVariants: Variants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.3,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      y: reduceMotion ? 0 : -6,
      transition: {
        duration: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const sessionVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.2,
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.12,
      },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {!isConnected && (
        <MotionWelcomeView
          key="welcome"
          variants={welcomeVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          startButtonText={appConfig.startButtonText}
          language={language}
          onLanguageChange={onLanguageChange}
          onStartCall={start}
        />
      )}

      {isConnected && (
        <MotionSessionView
          key="session-view"
          variants={sessionVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          appConfig={appConfig}
        />
      )}
    </AnimatePresence>
  );
}