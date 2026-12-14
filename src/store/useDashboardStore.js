import { create } from 'zustand';
import { appendAuditEntry, buildFieldDiff } from '../shared/api/auditLog';
import {
  createCustomerRecord,
  fetchCustomers,
  updateCustomerStatusRecord,
} from '../shared/api/customersApi';
import { createOrderRecord, fetchOrders, updateOrderStatusRecord } from '../shared/api/ordersApi';
import {
  createProductRecord,
  deleteProductRecord,
  fetchProducts,
  updateProductRecord,
} from '../shared/api/productsApi';
import { isSupabaseConfigured } from '../shared/api/supabaseClient';

const FETCHERS = {
  products: fetchProducts,
  orders: fetchOrders,
  customers: fetchCustomers,
};

const VALID_RANGES = new Set(['7d', '30d', '90d', '12m']);
const REVALIDATE_COOLDOWN_MS = 15_000;

let inflight = {};
let lastRevalidatedAt = 0;

function createEmptyResource() {
  return {
    items: [],
    loading: false,
    error: '',
    initialized: false,
  };
}

function getErrorMessage(error, fallback) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export const useDashboardStore = create((set, get) => ({
  userId: null,
  products: createEmptyResource(),
  orders: createEmptyResource(),
  customers: createEmptyResource(),

  dateRange: '30d',
  categoryFilter: 'All categories',
  globalSearchQuery: '',

  setDateRange: (nextRange) => {
    if (!VALID_RANGES.has(nextRange)) return;
    if (get().dateRange === nextRange) return;
    set({ dateRange: nextRange });
  },

  setCategoryFilter: (category) =>
    set({ categoryFilter: category && category.trim() ? category : 'All categories' }),

  setGlobalSearchQuery: (query) => set({ globalSearchQuery: query }),
  clearGlobalSearch: () => set({ globalSearchQuery: '' }),

  syncUser: (userId) => {
    const nextUserId = userId ?? null;
    if (get().userId === nextUserId) return;
    inflight = {};
    lastRevalidatedAt = 0;
    set({
      userId: nextUserId,
      products: createEmptyResource(),
      orders: createEmptyResource(),
      customers: createEmptyResource(),
    });
  },

  fetchResource: async (key, userId, { force = false } = {}) => {
    if (!userId) return [];
    get().syncUser(userId);

    if (!isSupabaseConfigured) {
      const message =
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.';
      set((state) => ({
        [key]: { ...state[key], loading: false, error: message, initialized: true },
      }));
      return [];
    }

    const current = get()[key];
    if (!force && current.initialized && !current.error) {
      return current.items;
    }
    if (inflight[key]) {
      return inflight[key];
    }

    set((state) => ({
      [key]: { ...state[key], loading: true, error: '' },
    }));

    const request = FETCHERS[key]()
      .then((items) => {
        if (get().userId !== userId) return [];
        set((state) => ({
          [key]: { ...state[key], items, loading: false, error: '', initialized: true },
        }));
        return items;
      })
      .catch((error) => {
        if (get().userId !== userId) return [];
        set((state) => ({
          [key]: {
            ...state[key],
            loading: false,
            error: getErrorMessage(error, `Could not load ${key} from Supabase.`),
            initialized: true,
          },
        }));
        return get()[key].items;
      })
      .finally(() => {
        delete inflight[key];
      });

    inflight[key] = request;
    return request;
  },

  ensureLoaded: async (userId, { force = false } = {}) => {
    if (!userId) return;
    get().syncUser(userId);
    await Promise.all([
      get().fetchResource('products', userId, { force }),
      get().fetchResource('orders', userId, { force }),
      get().fetchResource('customers', userId, { force }),
    ]);
    if (get().userId === userId) {
      lastRevalidatedAt = Date.now();
    }
  },

  reloadResource: (key, userId) => get().fetchResource(key, userId, { force: true }),

  createProduct: async (product) => {
    const created = await createProductRecord(product);
    set((state) => ({
      products: { ...state.products, items: [created, ...state.products.items], error: '' },
    }));
    appendAuditEntry({
      action: 'create',
      entityType: 'product',
      entityLabel: created.name || created.sku || 'Product',
      diff: buildFieldDiff(null, created, ['sku', 'category', 'price', 'stock', 'status']),
    });
    return created;
  },

  updateProduct: async (product) => {
    const previous = get().products.items.find((item) => item.dbId === product.dbId);
    const updated = await updateProductRecord(product);
    set((state) => ({
      products: {
        ...state.products,
        items: state.products.items.map((item) => (item.dbId === updated.dbId ? updated : item)),
        error: '',
      },
    }));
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
  },

  deleteProduct: async (product) => {
    await deleteProductRecord(product.dbId);
    set((state) => ({
      products: {
        ...state.products,
        items: state.products.items.filter((item) => item.dbId !== product.dbId),
        error: '',
      },
    }));
    appendAuditEntry({
      action: 'delete',
      entityType: 'product',
      entityLabel: product.name || product.sku || 'Product',
      diff: [{ field: 'sku', from: product.sku ?? product.dbId, to: null }],
    });
  },

  createOrder: async (order) => {
    const { order: created, updatedProducts } = await createOrderRecord(order);
    set((state) => {
      const nextProducts =
        Array.isArray(updatedProducts) && updatedProducts.length
          ? (() => {
              const byDbId = new Map(updatedProducts.map((item) => [item.dbId, item]));
              return {
                ...state.products,
                items: state.products.items.map((item) => byDbId.get(item.dbId) ?? item),
                error: '',
              };
            })()
          : state.products;
      return {
        products: nextProducts,
        orders: { ...state.orders, items: [created, ...state.orders.items], error: '' },
      };
    });
    appendAuditEntry({
      action: 'create',
      entityType: 'order',
      entityLabel: created.id || created.customerName || 'Order',
      diff: buildFieldDiff(null, created, ['status', 'paymentStatus', 'amount', 'total']),
    });
    return created;
  },

  updateOrderStatus: async (order, nextStatus, nextHistory) => {
    const { order: updated, updatedProducts } = await updateOrderStatusRecord(
      order,
      nextStatus,
      nextHistory,
    );
    set((state) => {
      const nextProducts =
        Array.isArray(updatedProducts) && updatedProducts.length
          ? (() => {
              const byDbId = new Map(updatedProducts.map((item) => [item.dbId, item]));
              return {
                ...state.products,
                items: state.products.items.map((item) => byDbId.get(item.dbId) ?? item),
                error: '',
              };
            })()
          : state.products;
      return {
        products: nextProducts,
        orders: {
          ...state.orders,
          items: state.orders.items.map((item) => (item.dbId === updated.dbId ? updated : item)),
          error: '',
        },
      };
    });
    appendAuditEntry({
      action: 'update',
      entityType: 'order',
      entityLabel: updated.id || order.id || order.customerName || 'Order',
      diff: [{ field: 'status', from: order.status ?? null, to: updated.status ?? nextStatus }],
    });
    return updated;
  },

  createCustomer: async (customer) => {
    const created = await createCustomerRecord(customer);
    set((state) => ({
      customers: { ...state.customers, items: [created, ...state.customers.items], error: '' },
    }));
    appendAuditEntry({
      action: 'create',
      entityType: 'customer',
      entityLabel: created.name || created.email || 'Customer',
      diff: buildFieldDiff(null, created, ['email', 'status']),
    });
    return created;
  },

  updateCustomerStatus: async (customer, nextStatus) => {
    const updated = await updateCustomerStatusRecord(customer.dbId, nextStatus);
    set((state) => ({
      customers: {
        ...state.customers,
        items: state.customers.items.map((item) => (item.dbId === updated.dbId ? updated : item)),
        error: '',
      },
    }));
    appendAuditEntry({
      action: 'update',
      entityType: 'customer',
      entityLabel: updated.name || customer.name || customer.email || 'Customer',
      diff: [{ field: 'status', from: customer.status ?? null, to: updated.status ?? nextStatus }],
    });
    return updated;
  },
}));

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    const { userId, ensureLoaded } = useDashboardStore.getState();
    if (document.visibilityState !== 'visible' || !userId) return;
    const now = Date.now();
    if (now - lastRevalidatedAt < REVALIDATE_COOLDOWN_MS) return;
    lastRevalidatedAt = now;
    void ensureLoaded(userId, { force: true });
  });
}
