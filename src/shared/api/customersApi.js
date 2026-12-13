import { supabaseRestRequest } from './supabaseClient';

export function mapCustomerFromRow(row) {
  return {
    dbId: row.id,
    id: row.code,
    name: row.name,
    email: row.email,
    phone: row.phone ?? '',
    registeredAt: row.registered_at,
    status: row.status,
  };
}

function mapCustomerToRow(customer) {
  return {
    code: customer.id,
    name: customer.name,
    email: customer.email,
    phone: customer.phone || null,
    registered_at: customer.registeredAt,
    status: customer.status,
  };
}

export async function fetchCustomers({ signal } = {}) {
  const rows = await supabaseRestRequest('customers?select=*&order=registered_at.desc', { signal });
  return Array.isArray(rows) ? rows.map(mapCustomerFromRow) : [];
}

export async function createCustomerRecord(customer) {
  const rows = await supabaseRestRequest('customers', {
    method: 'POST',
    prefer: 'return=representation',
    body: mapCustomerToRow(customer),
  });
  if (!Array.isArray(rows) || !rows.length) {
    throw new Error('Customer was created, but no record was returned.');
  }
  return mapCustomerFromRow(rows[0]);
}

export async function updateCustomerStatusRecord(dbId, status) {
  if (!dbId) {
    throw new Error('Missing database identifier for this customer.');
  }
  const rows = await supabaseRestRequest(`customers?id=eq.${encodeURIComponent(dbId)}`, {
    method: 'PATCH',
    prefer: 'return=representation',
    body: { status },
  });
  if (!Array.isArray(rows) || !rows.length) {
    throw new Error('Customer could not be found or updated.');
  }
  return mapCustomerFromRow(rows[0]);
}
