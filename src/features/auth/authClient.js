export const AUTH_STORAGE_KEY = 'nexus.supabase.auth.v1';
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isAuthConfigured = Boolean(supabaseUrl && anonKey);

function getSessionStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function endpoint(path) {
  if (!supabaseUrl || !anonKey) throw new Error('Authentication is not configured.');
  return `${supabaseUrl}/auth/v1/${path}`;
}

function readError(data) {
  return (
    data.msg ?? data.message ?? data.error_description ?? data.error ?? 'Authentication failed.'
  );
}

async function request(path, body, accessToken) {
  const response = await fetch(endpoint(path), {
    method: body ? 'POST' : 'GET',
    headers: {
      apikey: anonKey,
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(readError(data));
  return data;
}

export function toSession(data) {
  if (!data.access_token || !data.refresh_token || !data.user) {
    throw new Error('The authentication provider returned an incomplete session.');
  }
  const expiresIn =
    typeof data.expires_in === 'number' && Number.isFinite(data.expires_in) && data.expires_in > 0
      ? data.expires_in
      : 3600;
  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at:
      typeof data.expires_at === 'number' && Number.isFinite(data.expires_at)
        ? data.expires_at
        : Math.floor(Date.now() / 1000) + expiresIn,
    isRecovery: false,
    user: data.user,
  };
}

export function saveSession(session) {
  try {
    const storage = getSessionStorage();
    if (!storage) return false;
    storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    return true;
  } catch {
    return false;
  }
}

export function clearSession() {
  try {
    getSessionStorage()?.removeItem(AUTH_STORAGE_KEY);
  } catch {
    /* Keep in-memory sign-out usable when browser storage is unavailable. */
  }
}

export function readSession() {
  try {
    const value = getSessionStorage()?.getItem(AUTH_STORAGE_KEY);
    if (!value) return null;
    const session = JSON.parse(value);
    if (!session || typeof session !== 'object') return null;
    const candidate = session;
    if (
      typeof candidate.access_token !== 'string' ||
      !candidate.access_token ||
      typeof candidate.refresh_token !== 'string' ||
      !candidate.refresh_token ||
      typeof candidate.expires_at !== 'number' ||
      !Number.isFinite(candidate.expires_at) ||
      !candidate.user ||
      typeof candidate.user.id !== 'string' ||
      !candidate.user.id ||
      (candidate.user.email !== undefined && typeof candidate.user.email !== 'string')
    ) {
      clearSession();
      return null;
    }
    return {
      ...candidate,
      isRecovery: candidate.isRecovery === true || candidate.user.id === 'recovery-session',
    };
  } catch {
    clearSession();
    return null;
  }
}

export async function signIn(email, password) {
  return toSession(await request('token?grant_type=password', { email, password }));
}

export async function signUp(email, password, fullName) {
  return request('signup', { email, password, data: { full_name: fullName } });
}

export async function sendPasswordReset(email) {
  const redirect = encodeURIComponent(`${window.location.origin}/reset-password`);
  await request(`recover?redirect_to=${redirect}`, { email });
}

export async function updatePassword(session, password) {
  const response = await fetch(endpoint('user'), {
    method: 'PUT',
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ password }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(readError(data));
  return {
    ...session,
    isRecovery: false,
    user: data.user ?? session.user,
  };
}

export async function refreshSession(session) {
  return toSession(
    await request('token?grant_type=refresh_token', { refresh_token: session.refresh_token }),
  );
}

export async function signOut(session) {
  await fetch(endpoint('logout'), {
    method: 'POST',
    headers: { apikey: anonKey, Authorization: `Bearer ${session.access_token}` },
  });
}

export function sessionFromRecoveryUrl() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  if (params.get('type') !== 'recovery') return null;
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');
  const rawExpires = Number(params.get('expires_in') ?? '3600');
  const expiresIn = Number.isFinite(rawExpires) && rawExpires > 0 ? rawExpires : 3600;
  if (!accessToken || !refreshToken) return null;
  // The recovery link's access token is validated by Supabase when the password is updated.
  return {
    access_token: accessToken,
    refresh_token: refreshToken,
    expires_at: Math.floor(Date.now() / 1000) + expiresIn,
    isRecovery: true,
    user: { id: 'recovery-session', email: '' },
  };
}
