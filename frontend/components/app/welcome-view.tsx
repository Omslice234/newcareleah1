'use client';

import { useState, type ComponentProps } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_CONFIG,
  LANGUAGE_OPTIONS,
  type LanguageCode,
} from '@/lib/languages';

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
  language?: LanguageCode;
  onLanguageChange?: (language: LanguageCode) => void;
}

const WELCOME_COPY = {
  en: {
    heading: 'Your intake starts with',
    highlight: 'a conversation.',
    description:
      'Meet Leah, your AI intake assistant. Share your details naturally, review your answers, and submit your form.',
    microphone: 'Allow microphone access when prompted.',
    avatarTitle: 'Meet Leah',
    avatarCaption: 'Your conversational intake assistant',
    avatarAlt: 'Leah, your AI intake assistant',
  },

  fr: {
    heading: 'Votre formulaire commence par',
    highlight: 'une conversation.',
    description:
      'Découvrez Leah, votre assistante IA pour remplir votre formulaire. Communiquez vos informations naturellement, vérifiez vos réponses, puis envoyez votre formulaire.',
    microphone:
      'Autorisez l’accès au microphone lorsque cela vous est demandé.',
    avatarTitle: 'Voici Leah',
    avatarCaption: 'Votre assistante pour remplir votre formulaire',
    avatarAlt:
      'Leah, votre assistante IA pour remplir votre formulaire',
  },

  ar: {
    heading: 'تبدأ تعبئة نموذجك',
    highlight: 'بمحادثة.',
    description:
      'تعرّف على ليا، مساعدتك بالذكاء الاصطناعي لتعبئة نموذج الاستقبال. شارك بياناتك بطريقة طبيعية، وراجع إجاباتك، ثم أرسل النموذج.',
    microphone: 'اسمح بالوصول إلى الميكروفون عند طلب الإذن.',
    avatarTitle: 'تعرّف على ليا',
    avatarCaption: 'مساعدتك لتعبئة نموذج الاستقبال عبر المحادثة',
    avatarAlt:
      'ليا، مساعدتك بالذكاء الاصطناعي لتعبئة نموذج الاستقبال',
  },
} satisfies Record<
  LanguageCode,
  {
    heading: string;
    highlight: string;
    description: string;
    microphone: string;
    avatarTitle: string;
    avatarCaption: string;
    avatarAlt: string;
  }
>;

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  language,
  onLanguageChange,
  ref,
  className,
  ...props
}: ComponentProps<'div'> & WelcomeViewProps) => {
  const [localLanguage, setLocalLanguage] =
    useState<LanguageCode>(DEFAULT_LANGUAGE);

  const selectedLanguage = language ?? localLanguage;
  const languageConfig = LANGUAGE_CONFIG[selectedLanguage];
  const copy = WELCOME_COPY[selectedLanguage];
  const isArabic = selectedLanguage === 'ar';

  const buttonText =
    selectedLanguage === 'en'
      ? startButtonText || languageConfig.startButtonText
      : languageConfig.startButtonText;

  const handleLanguageChange = (nextLanguage: LanguageCode) => {
    setLocalLanguage(nextLanguage);
    onLanguageChange?.(nextLanguage);
  };

  return (
    <div
      {...props}
      ref={ref}
      lang={selectedLanguage}
      dir={languageConfig.direction}
      className={[
        'relative isolate w-full overflow-hidden',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_35%,rgba(139,92,246,0.12),transparent_60%)]"
      />

      <section
        aria-labelledby="welcome-heading"
        className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:py-24"
      >
        <div className="max-w-xl">
          <h1
            id="welcome-heading"
            className="text-4xl leading-[1.12] font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {copy.heading}{' '}

            <span className="text-violet-600 dark:text-violet-300">
              {copy.highlight}
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {copy.description}
          </p>

          <fieldset className="mt-8 min-w-0 border-0 p-0">
            <legend className="mb-3 text-sm font-semibold text-foreground">
              {languageConfig.languageLabel}
            </legend>

            <div className="flex flex-wrap gap-2">
              {LANGUAGE_OPTIONS.map((option) => {
                const isSelected =
                  selectedLanguage === option.code;

                return (
                  <button
                    key={option.code}
                    type="button"
                    lang={option.code}
                    dir={option.direction}
                    aria-pressed={isSelected}
                    onClick={() =>
                      handleLanguageChange(option.code)
                    }
                    className={[
                      'inline-flex min-h-11 items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors duration-200',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                      isSelected
                        ? 'border-violet-600 bg-violet-600 text-white shadow-md shadow-violet-600/15'
                        : 'border-violet-200/80 bg-white/70 text-foreground hover:border-violet-400 hover:bg-violet-50 dark:border-violet-300/20 dark:bg-white/5 dark:hover:border-violet-300/50 dark:hover:bg-violet-400/10',
                    ].join(' ')}
                  >
                    {option.nativeName}
                  </button>
                );
              })}
            </div>

            <p
              aria-live="polite"
              aria-atomic="true"
              className="mt-3 text-sm leading-6 text-muted-foreground"
            >
              {languageConfig.conversationHint}
            </p>
          </fieldset>

          <div className="mt-7">
            <Button
              type="button"
              size="lg"
              onClick={onStartCall}
              className="h-14 w-full gap-3 rounded-2xl bg-violet-600 px-8 font-sans text-base font-semibold text-white shadow-lg shadow-violet-600/20 transition-colors hover:bg-violet-700 focus-visible:ring-violet-500 focus-visible:ring-offset-2 sm:w-auto"
            >
              {buttonText}

              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={
                  isArabic ? 'rotate-180' : undefined
                }
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Button>

            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <rect
                  x="9"
                  y="2"
                  width="6"
                  height="12"
                  rx="3"
                />

                <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8" />
              </svg>

              {copy.microphone}
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          <div className="overflow-hidden rounded-[2rem] border border-violet-200/70 bg-white shadow-2xl shadow-violet-950/10 dark:border-violet-300/15 dark:bg-[#191620] dark:shadow-black/25">
            <div className="relative aspect-[4/5] overflow-hidden bg-violet-100 dark:bg-violet-950/30">
              <Image
                src="/NewCareLz.png"
                alt={copy.avatarAlt}
                fill
                priority
                sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 384px, 448px"
                className="object-cover object-top"
              />
            </div>

            <div className="px-6 py-5">
              <p className="text-lg font-semibold tracking-tight text-foreground">
                {copy.avatarTitle}
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {copy.avatarCaption}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};