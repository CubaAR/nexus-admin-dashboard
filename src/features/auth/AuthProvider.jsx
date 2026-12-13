import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './authContext';
import {
  AUTH_STORAGE_KEY,
  clearSession,
  readSession,
  refreshSession,
  saveSession,
  signIn as providerSignIn,
  signOut as providerSignOut,
} from './authClient';

let inFlightRefresh = null;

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

export function AuthProvider({ children }) {
  const [session, setSessionState] = useState(null);
  const [loading, setLoading] = useState(true);

  const setSession = useCallback((next) => {
    setSessionState(next);
    if (next) saveSession(next);
    else clearSession();
  }, []);

  useEffect(() => {
    let active = true;
    async function restore() {
      const stored = readSession();
      if (!stored) {
        if (active) setLoading(false);
        return;
      }
      if (stored.isRecovery || stored.user?.id === 'recovery-session') {
        if (active) {
          setSessionState(stored);
          setLoading(false);
        }
        return;
      }
      try {
        const current =
          stored.expires_at <= Date.now() / 1000 + 30 ? await coordinatedRefresh(stored) : stored;
        if (active) setSession(current);
      } catch {
        if (active) setSession(null);
      } finally {
        if (active) setLoading(false);
      }
    }
    void restore();
    return () => {
      active = false;
    };
  }, [setSession]);

  useEffect(() => {
    function onStorage(event) {
      if (event.key !== null && event.key !== AUTH_STORAGE_KEY) return;
      setSessionState(readSession());
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (!session || session.isRecovery || session.user?.id === 'recovery-session') return;
    const delay = Math.max(1000, session.expires_at * 1000 - Date.now() - 60_000);
    const timer = window.setTimeout(() => {
      void coordinatedRefresh(session)
        .then((next) => {
          if (next) setSession(next);
          else setSessionState(null);
        })
        .catch(() => setSession(null));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [session, setSession]);

  const signIn = useCallback(
    async (email, password) => {
      setSession(await providerSignIn(email, password));
    },
    [setSession],
  );

  const signOut = useCallback(async () => {
    const activeSession = session;
    setSession(null);
    if (activeSession) await providerSignOut(activeSession).catch(() => undefined);
  }, [session, setSession]);

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      loading,
      signIn,
      signOut,
      setSession,
    }),
    [session, loading, signIn, signOut, setSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
