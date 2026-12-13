export const AUTH_TITLES = {
  'sign-in': 'Welcome back',
  'sign-up': 'Create your account',
  'forgot-password': 'Reset your password',
  'reset-password': 'Choose a new password',
};

export const AUTH_DESCRIPTIONS = {
  'sign-in': 'Sign in to your Nexus workspace to continue.',
  'sign-up': 'Create an account to explore the Nexus workspace.',
  'forgot-password': 'Enter your email and we’ll send a secure reset link.',
  'reset-password': 'Use a strong password you have not used elsewhere.',
};

export function validateAuthForm({ mode, fullName, email, password, confirmPassword }) {
  if (mode === 'sign-up' && fullName.trim().length < 2) return 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && mode !== 'reset-password') {
    return 'Enter a valid email address.';
  }
  if (
    (mode === 'sign-in' || mode === 'sign-up' || mode === 'reset-password') &&
    password.length < 8
  ) {
    return 'Use a password with at least 8 characters.';
  }
  if (mode === 'sign-up' && !/[A-Za-z]/.test(password)) {
    return 'Include at least one letter in your password.';
  }
  if (mode === 'sign-up' && !/\d/.test(password)) {
    return 'Include at least one number in your password.';
  }
  if ((mode === 'sign-up' || mode === 'reset-password') && password !== confirmPassword) {
    return 'The passwords do not match.';
  }
  return '';
}

export function resolveReturnPath(fromState) {
  const path = fromState?.pathname;
  if (path?.startsWith('/') && !path.startsWith('//')) {
    return `${path}${fromState.search ?? ''}${fromState.hash ?? ''}`;
  }
  return '/overview';
}
