export const DEFAULT_PREFERENCES = {
  profile: { displayName: 'Workspace Admin', email: '', role: 'Admin' },
  theme: 'light',
  notifications: { orders: true, products: true, customers: true },
  locale: 'en-IN',
  currency: 'INR',
};

export function defaultPreferencesForUser(user) {
  const email = user?.email ?? '';
  const metadataName = user?.user_metadata?.full_name?.trim();
  const displayName = metadataName || (email ? email.split('@')[0] : 'Workspace Admin');
  return {
    profile: {
      displayName,
      email,
      role: 'Admin',
    },
    theme: 'light',
    notifications: { orders: true, products: true, customers: true },
    locale: 'en-IN',
    currency: 'INR',
  };
}

export function validateProfile(profile) {
  const errors = {};
  if (profile.displayName.trim().length < 2) {
    errors.displayName = 'Enter a name with at least 2 characters.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (profile.role.trim().length < 2) {
    errors.role = 'Enter a role or job title.';
  }
  return errors;
}
