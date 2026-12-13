import { appendAuditEntry, buildFieldDiff } from './auditLog';
import { createCustomerRecord, fetchCustomers, updateCustomerStatusRecord } from './customersApi';
import { createOrderRecord, fetchOrders, updateOrderStatusRecord } from './ordersApi';
import {
  createProductRecord,
  deleteProductRecord,
  fetchProducts,
  updateProductRecord,
} from './productsApi';
import { isSupabaseConfigured } from './supabaseClient';

const FETCHERS = {
  products: fetchProducts,
  orders: fetchOrders,
  customers: fetchCustomers,
};

function createEmptyResource() {
  return {
    items: [],
    loading: false,
    error: '',
    initialized: false,
  };
}

function createInitialState() {
  return {
    userId: null,
    products: createEmptyResource(),
    orders: createEmptyResource(),
    customers: createEmptyResource(),
  };
}

const REVALIDATE_COOLDOWN_MS = 15_000;

let state = createInitialState();
let inflight = {};
let lastRevalidatedAt = 0;
const listeners = new Set();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeWorkspace(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getWorkspaceSnapshot() {
  return state;
}

export function syncWorkspaceUser(userId) {
  const nextUserId = userId ?? null;
  if (state.userId === nextUserId) return;
  inflight = {};
  lastRevalidatedAt = 0;
  state = {
    ...createInitialState(),
    userId: nextUserId,
  };
  emit();
}

function patchResource(key, patch) {
  state = {
    ...state,
    [key]: {
      ...state[key],
      ...patch,
    },
  };
  emit();
}

function getErrorMessage(error, fallback) {
  return error instanceof Error && error.message ? error.message : fallback;
}

async function fetchResource(key, userId, { force = false } = {}) {
  if (!userId) return [];
  syncWorkspaceUser(userId);

  if (!isSupabaseConfigured) {
    const message =
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.';
    patchResource(key, { loading: false, error: message, initialized: true });
    return [];
  }

  const current = state[key];
  if (!force && current.initialized && !current.error) {
    return current.items;
  }
  if (inflight[key]) {
    return inflight[key];
  }

  patchResource(key, { loading: true, error: '' });

  const request = FETCHERS[key]()
    .then((items) => {
      if (state.userId !== userId) return [];
      patchResource(key, { items, loading: false, error: '', initialized: true });
      return items;
    })
    .catch((error) => {
      if (state.userId !== userId) return [];
      patchResource(key, {
        loading: false,
        error: getErrorMessage(error, `Could not load ${key} from Supabase.`),
        initialized: true,
      });
      return state[key].items;
    })
    .finally(() => {
      delete inflight[key];
    });

  inflight[key] = request;
  return request;
}

export async function ensureWorkspaceLoaded(userId, { force = false } = {}) {
  if (!userId) return;
  syncWorkspaceUser(userId);
  await Promise.all([
    fetchResource('products', userId, { force }),
    fetchResource('orders', userId, { force }),
    fetchResource('customers', userId, { force }),
  ]);
  if (state.userId === userId) {
    lastRevalidatedAt = Date.now();
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || !state.userId) return;
    const now = Date.now();
    if (now - lastRevalidatedAt < REVALIDATE_COOLDOWN_MS) return;
    lastRevalidatedAt = now;
    void ensureWorkspaceLoaded(state.userId, { force: true });
  });
}

export function reloadWorkspaceResource(key, userId) {
  return fetchResource(key, userId, { force: true });
}

export async function createProductInStore(product) {
  const created = await createProductRecord(product);
  patchResource('products', {
    items: [created, ...state.products.items],
    error: '',
  });
  appendAuditEntry({
    action: 'create',
    entityType: 'product',
    entityLabel: created.name || created.sku || 'Product',
    diff: buildFieldDiff(null, created, ['sku', 'category', 'price', 'stock', 'status']),
  });
  return created;
}

export async function updateProductInStore(product) {
  const previous = state.products.items.find((item) => item.dbId === product.dbId);
  const updated = await updateProductRecord(product);
  patchResource('products', {
    items: state.products.items.map((item) => (item.dbId === updated.dbId ? updated : item)),
    error: '',
  });
  const diff = buildFieldDiff(previous, updated, [
    'name',
    'sku',
    'category',
    'price',
    'stock',
    'status',
  ]);
  appendAuditEntry({
    action: 'update',
    entityType: 'product',
    entityLabel: updated.name || updated.sku || 'Product',
    diff: diff.length ? diff : [{ field: 'record', from: 'previous', to: 'updated' }],
  });
  return updated;
}

export async function deleteProductInStore(product) {
  await deleteProductRecord(product.dbId);
  patchResource('products', {
    items: state.products.items.filter((item) => item.dbId !== product.dbId),
    error: '',
  });
  appendAuditEntry({
    action: 'delete',
    entityType: 'product',
    entityLabel: product.name || product.sku || 'Product',
    diff: [{ field: 'sku', from: product.sku ?? product.dbId, to: null }],
  });
}

function mergeUpdatedProducts(updatedProducts) {
  if (!Array.isArray(updatedProducts) || !updatedProducts.length) return;
  const byDbId = new Map(updatedProducts.map((item) => [item.dbId, item]));
  patchResource('products', {
    items: state.products.items.map((item) => byDbId.get(item.dbId) ?? item),
    error: '',
  });
}

export async function createOrderInStore(order) {
  const { order: created, updatedProducts } = await createOrderRecord(order);
  mergeUpdatedProducts(updatedProducts);
  patchResource('orders', {
    items: [created, ...state.orders.items],
    error: '',
  });
  appendAuditEntry({
    action: 'create',
    entityType: 'order',
    entityLabel: created.id || created.customerName || 'Order',
    diff: buildFieldDiff(null, created, ['status', 'paymentStatus', 'amount', 'total']),
  });
  return created;
}

export async function updateOrderStatusInStore(order, nextStatus, nextHistory) {
  const { order: updated, updatedProducts } = await updateOrderStatusRecord(
    order,
    nextStatus,
    nextHistory,
  );
  mergeUpdatedProducts(updatedProducts);
  patchResource('orders', {
    items: state.orders.items.map((item) => (item.dbId === updated.dbId ? updated : item)),
    error: '',
  });
  appendAuditEntry({
    action: 'update',
    entityType: 'order',
    entityLabel: updated.id || order.id || order.customerName || 'Order',
    diff: [{ field: 'status', from: order.status ?? null, to: updated.status ?? nextStatus }],
  });
  return updated;
}

export async function createCustomerInStore(customer) {
  const created = await createCustomerRecord(customer);
  patchResource('customers', {
    items: [created, ...state.customers.items],
    error: '',
  });
  appendAuditEntry({
    action: 'create',
    entityType: 'customer',
    entityLabel: created.name || created.email || 'Customer',
    diff: buildFieldDiff(null, created, ['email', 'status']),
  });
  return created;
}

export async function updateCustomerStatusInStore(customer, nextStatus) {
  const updated = await updateCustomerStatusRecord(customer.dbId, nextStatus);
  patchResource('customers', {
    items: state.customers.items.map((item) => (item.dbId === updated.dbId ? updated : item)),
    error: '',
  });
  appendAuditEntry({
    action: 'update',
    entityType: 'customer',
    entityLabel: updated.name || customer.name || customer.email || 'Customer',
    diff: [{ field: 'status', from: customer.status ?? null, to: updated.status ?? nextStatus }],
  });
  return updated;
}
