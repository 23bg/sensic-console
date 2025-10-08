const ROUTES = {
  ROOT: '/',
  HOME: '',

  OVERVIEW: 'overview',

  TEAMS: 'teams',
  AUTOMATION: 'automation',
  AUTOMATION_CREATE: 'automation/create',

  DEVICES: {
    LIST: 'devices',
    DETAIL: 'devices/:deviceId',
  },

  INTEGRATION: 'integration',
  USAGES: 'usages',
  BILLING: 'billing',
  SETTINGS: 'settings',

  USERS: 'users', // Users/Team Members

  PROFILE: 'profile/:username',
  PROFILE_ORG: 'organization/:username',

  HELP_CENTER: 'help-center',
  FAQs: 'faqs',
  CONTACT: 'contact',

  LOG_IN: '/log-in',
  SIGN_UP: '/sign-up',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  VERIFICATION: '/verification',
  MFA_VERIFICATION: '/mfa-verification',

  INVITE: 'invite',

  NOT_FOUND: '*'
};

export default ROUTES;
