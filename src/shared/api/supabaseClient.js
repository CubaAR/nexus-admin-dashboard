import { readSession, refreshSession, saveSession } from '../../features/auth/authClient';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && anonKey);

let pendingRefresh = null;

export class ApiError extends Error {
  constructor(message, { status = 0, code = '', details = '' } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function getValidAccessToken(forceRefresh = false) {
  const session = readSession();
  if (!session?.access_token) {
    throw new ApiError('Your session has expired. Please sign in again.', { status: 401 });
  }
  const expiresSoon = session.expires_at <= Math.floor(Date.now() / 1000) + 15;
  if (!forceRefresh && !expiresSoon) {
    return session.access_token;
  }
  if (!session.refresh_token) {
    throw new ApiError('Your session has expired. Please sign in again.', { status: 401 });
  }
  if (!pendingRefresh) {
    pendingRefresh = refreshSession(session)
      .then((next) => {
        saveSession(next);
        return next.access_token;
      })
      .finally(() => {
        pendingRefresh = null;
      });
  }
  return pendingRefresh;
}

function formatApiError(status, payload) {
  if (payload?.code === '23505') {
    const message = String(payload?.message ?? '');
    if (message.includes('products_user_sku')) {
      return 'A product with this SKU already exists.';
    }
    if (message.includes('customers_user_email')) {
      return 'A customer with this email already exists.';
    }
    if (message.includes('orders_user_number')) {
      return 'An order with this order number already exists.';
    }
    return 'A record with these unique details already exists.';
  }
  return (
    payload?.message ??
    payload?.error_description ??
    payload?.error ??
    (status === 401
      ? 'Authentication required. Please sign in again.'
      : status === 403
        ? 'You do not have permission to access this data.'
        : 'Could not reach Supabase database.')
  );
}

export async function supabaseRestRequest(
  path,
  { method = 'GET', body, prefer, signal, retryOnAuth = true } = {},
) {
  if (!supabaseUrl || !anonKey) {
    throw new ApiError(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.',
    );
  }

  const token = await getValidAccessToken(false);
  const headers = {
    apikey: anonKey,
    Authorization: `Bearer ${token}`,
    ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    ...(prefer ? { Prefer: prefer } : {}),
  };

  const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    method,
    headers,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    ...(signal ? { signal } : {}),
  });

  if (response.status === 401 && retryOnAuth) {
    try {
      const refreshedToken = await getValidAccessToken(true);
      const retryResponse = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
        method,
        headers: { ...headers, Authorization: `Bearer ${refreshedToken}` },
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        ...(signal ? { signal } : {}),
      });
      if (retryResponse.status === 204) return null;
      const retryText = await retryResponse.text();
      const retryData = retryText ? JSON.parse(retryText) : null;
      if (!retryResponse.ok) {
        throw new ApiError(formatApiError(retryResponse.status, retryData), {
          status: retryResponse.status,
          code: retryData?.code ?? '',
          details: retryData?.details ?? '',
        });
      }
      return retryData;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError('Your session expired. Please sign in again.', { status: 401 });
    }
  }

  if (response.status === 204) return null;

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new ApiError(formatApiError(response.status, data), {
      status: response.status,
      code: data?.code ?? '',
      details: data?.details ?? '',
    });
  }

  return data;
}
