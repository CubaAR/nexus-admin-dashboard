import { create } from 'zustand';
import {
  AUTH_STORAGE_KEY,
  clearSession,
  readSession,
  refreshSession,
  saveSession,
  signIn as providerSignIn,
  signOut as providerSignOut,
} from '../features/auth/authClient';
import { DEFAULT_PREFERENCES, defaultPreferencesForUser } from '../features/settings/settingsStore';
import { fetchUserSettings, upsertUserSettings } from '../shared/api/settingsApi';
import { isSupabaseConfigured } from '../shared/api/supabaseClient';
import {
  isValidRole,
  readStoredRole,
  WORKSPACE_ROLES,
  writeStoredRole,
} from '../shared/auth/rolePermissions';
import { useDashboardStore } from './useDashboardStore';
import { useUiStore } from './useUiStore';

let inFlightRefresh = null;
let refreshTimerId = null;
let preferencesAbortController = null;
let authInitialized = false;

async function coordinatedRefresh(targetSession) {
  if (inFlightRefresh) return inFlightRefresh;

  const execute = async () => {
    const latest = readSession();
    if (!latest) return null;
    if (latest.isRecovery || latest.user?.id === 'recovery-session') return latest;

    const nowSeconds = Date.now() / 1000;
    if (
      latest.refresh_token !== targetSession.refresh_token &&
      latest.expires_at > nowSeconds + 30
    ) {
      return latest;
    }

    return refreshSession(latest);
  };

  inFlightRefresh = (
    typeof navigator !== 'undefined' && navigator.locks?.request
      ? navigator.locks.request('nexus.auth.refresh', execute)
      : execute()
  ).finally(() => {
    inFlightRefresh = null;
  });

  return inFlightRefresh;
}

function clearRefreshTimer() {
  if (refreshTimerId !== null && typeof window !== 'undefined') {
    window.clearTimeout(refreshTimerId);
    refreshTimerId = null;
  }
}

function scheduleSessionRefresh(session, setSession) {
  clearRefreshTimer();
  if (
    typeof window === 'undefined' ||
    !session ||
    session.isRecovery ||
    session.user?.id === 'recovery-session'
  ) {
    return;
  }
  const delay = Math.max(1000, session.expires_at * 1000 - Date.now() - 60_000);
  refreshTimerId = window.setTimeout(() => {
    void coordinatedRefresh(session)
      .then((next) => setSession(next ?? null))
      .catch(() => setSession(null));
  }, delay);
}

function applyLocaleAndTheme(preferences) {
  useUiStore.getState().applyTheme(preferences.theme);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = preferences.locale;
  }
}

export const useAuthStore = create((set, get) => ({
  session: null,
  loading: true,
  role: readStoredRole(),
  roles: WORKSPACE_ROLES,
  preferences: DEFAULT_PREFERENCES,
  preferencesLoading: false,
  preferencesError: '',

  setRole: (nextRole) => {
    if (!isValidRole(nextRole)) return;
    writeStoredRole(nextRole);
    set({ role: nextRole });
  },

  setSession: (next) => {
    const previousUserId = get().session?.user?.id ?? null;
    const nextUserId = next?.user?.id ?? null;

    if (next) saveSession(next);
    else clearSession();

    set({ session: next });
    scheduleSessionRefresh(next, get().setSession);

    if (previousUserId !== nextUserId) {
      useUiStore.getState().resetReadNotifications();
      useDashboardStore.getState().syncUser(nextUserId);
      void get().loadPreferences();
    }
  },

  loadPreferences: async () => {
    preferencesAbortController?.abort();
    const controller = new AbortController();
    preferencesAbortController = controller;

    const user = get().session?.user ?? null;
    const userId = user?.id ?? null;
    if (!userId || userId === 'recovery-session') {
      set({
        preferences: DEFAULT_PREFERENCES,
        preferencesLoading: false,
        preferencesError: '',
      });
      if (typeof document !== 'undefined') {
        document.documentElement.lang = DEFAULT_PREFERENCES.locale;
      }
      return;
    }

    const fallbackDefaults = defaultPreferencesForUser(user);
    if (!isSupabaseConfigured) {
      set({
        preferences: fallbackDefaults,
        preferencesLoading: false,
        preferencesError: '',
      });
      applyLocaleAndTheme(fallbackDefaults);
      return;
    }

    set({ preferences: fallbackDefaults, preferencesLoading: true, preferencesError: '' });
    applyLocaleAndTheme(fallbackDefaults);

    try {
      const loaded = await fetchUserSettings(fallbackDefaults, { signal: controller.signal });
      if (!controller.signal.aborted) {
        set({ preferences: loaded, preferencesLoading: false, preferencesError: '' });
        applyLocaleAndTheme(loaded);
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        set({
          preferencesLoading: false,
          preferencesError:
            err instanceof Error && err.message
              ? err.message
              : 'Could not load settings from Supabase.',
        });
      }
    }
  },

  updatePreferences: async (next) => {
    const userId = get().session?.user?.id ?? null;
    if (!userId || userId === 'recovery-session') {
      return { ok: false, error: 'Sign in to save preferences to your account.' };
    }
    const previous = get().preferences;
    set({ preferences: next, preferencesError: '' });
    applyLocaleAndTheme(next);
    try {
      const saved = await upsertUserSettings(next, userId);
      set({ preferences: saved });
      applyLocaleAndTheme(saved);
      return { ok: true };
    } catch (err) {
      set({
        preferences: previous,
        preferencesError:
          err instanceof Error && err.message
            ? err.message
            : 'Could not save preferences to Supabase.',
      });
      applyLocaleAndTheme(previous);
      return {
        ok: false,
        error:
          err instanceof Error && err.message
            ? err.message
            : 'Could not save preferences to Supabase.',
      };
    }
  },

  toggleThemeAndSave: () => {
    const nextTheme = useUiStore.getState().toggleTheme();
    const { session, preferences, updatePreferences } = get();
    if (session?.user?.id && session.user.id !== 'recovery-session') {
      void updatePreferences({ ...preferences, theme: nextTheme });
    }
  },

  signIn: async (email, password) => {
    const session = await providerSignIn(email, password);
    get().setSession(session);
    return session;
  },

  signOut: async () => {
    const activeSession = get().session;
    get().setSession(null);
    if (activeSession) {
      await providerSignOut(activeSession).catch(() => undefined);
    }
  },

  initializeAuth: () => {
    if (authInitialized || typeof window === 'undefined') return () => {};
    authInitialized = true;

    const onStorage = (event) => {
      if (event.key !== null && event.key !== AUTH_STORAGE_KEY) return;
      get().setSession(readSession());
    };
    window.addEventListener('storage', onStorage);

    const restore = async () => {
      const stored = readSession();
      if (!stored) {
        set({ loading: false });
        return;
      }
      if (stored.isRecovery || stored.user?.id === 'recovery-session') {
        set({ session: stored, loading: false });
        return;
      }
      try {
        const current =
          stored.expires_at <= Date.now() / 1000 + 30 ? await coordinatedRefresh(stored) : stored;
        get().setSession(current);
      } catch {
        get().setSession(null);
      } finally {
        set({ loading: false });
      }
    };

    void restore();

    return () => {
      authInitialized = false;
      clearRefreshTimer();
      preferencesAbortController?.abort();
      window.removeEventListener('storage', onStorage);
    };
  },
}));
