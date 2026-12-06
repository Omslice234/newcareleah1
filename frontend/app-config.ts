export interface AppConfig {
  pageTitle: string;
  pageDescription: string;
  companyName: string;

  supportsChatInput: boolean;
  supportsVideoInput: boolean;
  supportsScreenShare: boolean;
  isPreConnectBufferEnabled: boolean;

  logo: string;
  startButtonText: string;
  accent?: string;
  logoDark?: string;
  accentDark?: string;

  agentName?: string;
  sandboxId?: string;
}

export const APP_CONFIG_DEFAULTS: AppConfig = {
  companyName: 'NewCareLeah',
  pageTitle: 'NewCareLeah | Healthcare Intake',
  pageDescription:
    'Complete your healthcare intake through a guided conversation with Leah, your AI intake assistant.',

  supportsChatInput: false,
  supportsVideoInput: false,
  supportsScreenShare: false,
  isPreConnectBufferEnabled: true,

  logo: '/NewCareLeah.png',
  logoDark: '/NewCareLeah.png',

  accent: '#7C3AED',
  accentDark: '#A78BFA',

  startButtonText: 'Start intake',

  agentName: process.env.AGENT_NAME ?? 'AIHealthcareIntakeForm',

  sandboxId: undefined,
};