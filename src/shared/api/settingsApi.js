import { supabaseRestRequest } from './supabaseClient';

export function mapSettingsFromRow(row, fallback) {
  if (!row) return fallback;
  return {
    profile: {
      displayName: row.display_name || fallback.profile.displayName,
      email: row.email || fallback.profile.email,
      role: row.role || fallback.profile.role,
    },
    theme: row.theme === 'dark' ? 'dark' : 'light',
    notifications: {
      orders: typeof row.notify_orders === 'boolean' ? row.notify_orders : true,
      products: typeof row.notify_products === 'boolean' ? row.notify_products : true,
      customers: typeof row.notify_customers === 'boolean' ? row.notify_customers : true,
    },
    locale: row.locale || fallback.locale,
    currency: row.currency || fallback.currency,
  };
}

function mapSettingsToRow(preferences, userId) {
  return {
    user_id: userId,
    display_name: preferences.profile.displayName,
    email: preferences.profile.email,
    role: preferences.profile.role,
    theme: preferences.theme,
    notify_orders: preferences.notifications.orders,
    notify_products: preferences.notifications.products,
    notify_customers: preferences.notifications.customers,
    locale: preferences.locale,
    currency: preferences.currency,
  };
}

export async function fetchUserSettings(fallback, { signal } = {}) {
  const rows = await supabaseRestRequest('user_settings?select=*&limit=1', { signal });
  const row = Array.isArray(rows) ? rows[0] : null;
  return mapSettingsFromRow(row, fallback);
}

export async function upsertUserSettings(preferences, userId) {
  const rows = await supabaseRestRequest('user_settings?on_conflict=user_id', {
    method: 'POST',
    prefer: 'resolution=merge-duplicates,return=representation',
    body: mapSettingsToRow(preferences, userId),
  });
  const row = Array.isArray(rows) ? rows[0] : null;
  return mapSettingsFromRow(row, preferences);
}
