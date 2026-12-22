import { useEffect, useMemo, useState } from 'react';
import { useAuthStore } from '../../../store/useAuthStore';
import { useUiStore } from '../../../store/useUiStore';
import { defaultPreferencesForUser, validateProfile } from '../settingsStore';

export function useSettings() {
  const user = useAuthStore((s) => s.session?.user ?? null);
  const preferences = useAuthStore((s) => s.preferences);
  const loading = useAuthStore((s) => s.preferencesLoading);
  const error = useAuthStore((s) => s.preferencesError);
  const reload = useAuthStore((s) => s.loadPreferences);
  const update = useAuthStore((s) => s.updatePreferences);
  const notify = useUiStore((s) => s.notify);

  const fallbackDefaults = useMemo(() => defaultPreferencesForUser(user), [user]);
  const [profile, setProfile] = useState(preferences.profile);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => setProfile(preferences.profile), [preferences.profile]);

  async function saveProfile(event) {
    event.preventDefault();
    const nextErrors = validateProfile(profile);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      notify('Review the highlighted profile fields.', 'error');
      return;
    }
    const next = {
      ...preferences,
      profile: {
        displayName: profile.displayName.trim(),
        email: profile.email.trim(),
        role: profile.role.trim(),
      },
    };
    setSaving(true);
    try {
      const result = await update(next);
      notify(
        result.ok
          ? 'Profile preferences saved to Supabase.'
          : result.error || 'Could not save profile preferences.',
        result.ok ? 'success' : 'error',
      );
    } finally {
      setSaving(false);
    }
  }

  async function resetProfile() {
    const defaults = fallbackDefaults.profile;
    setProfile(defaults);
    setErrors({});
    setSaving(true);
    try {
      const result = await update({ ...preferences, profile: defaults });
      notify(
        result.ok
          ? 'Profile restored to account defaults.'
          : result.error || 'Could not restore profile defaults.',
        result.ok ? 'success' : 'error',
      );
    } finally {
      setSaving(false);
    }
  }

  async function updatePreference(next, message) {
    setSaving(true);
    try {
      const result = await update(next);
      notify(
        result.ok ? message : result.error || 'Could not save preference.',
        result.ok ? 'success' : 'error',
      );
    } finally {
      setSaving(false);
    }
  }

  function toggleNotification(key) {
    void updatePreference(
      {
        ...preferences,
        notifications: { ...preferences.notifications, [key]: !preferences.notifications[key] },
      },
      'Notification preference saved.',
    );
  }

  return {
    preferences,
    profile,
    setProfile,
    errors,
    loading,
    error,
    saving,
    reload,
    saveProfile,
    resetProfile,
    updatePreference,
    toggleNotification,
  };
}
