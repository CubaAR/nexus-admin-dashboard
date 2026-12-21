import { serializeCsvRows } from '../../../shared/utils/csv';
import { downloadCsvFile } from '../../../shared/utils/downloadCsv';
import { toSafeIsoString } from '../../../shared/utils/formatters';
const storageKey = 'nexus-admin-order-status-v1';
const rangeDays = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
  '12m': 365,
};
const transitions = {
  Pending: ['Processing', 'Cancelled'],
  Processing: ['Shipped', 'Cancelled'],
  Shipped: ['Delivered'],
  Delivered: [],
  Cancelled: [],
};
export function getAllowedTransitions(status) {
  return transitions[status];
}
export function getOrdersPageCount(orderCount, pageSize) {
  return pageSize > 0 ? Math.ceil(orderCount / pageSize) : 0;
}
export function paginateOrders(orders, page, pageSize) {
  if (pageSize <= 0) return [];
  const safePage = Math.max(0, Math.floor(page));
  return orders.slice(safePage * pageSize, (safePage + 1) * pageSize);
}
export function summarizeOrders(orders) {
  return {
    totalOrders: orders.length,
    pendingOrders: orders.filter((order) => order.orderStatus === 'Pending').length,
    completedOrders: orders.filter((order) => order.orderStatus === 'Delivered').length,
    totalValue: orders.reduce((total, order) => total + order.amount, 0),
  };
}
export function filterAndSortOrders(orders, filters, sort, today = new Date()) {
  const query = filters.search.trim().toLocaleLowerCase();
  let startDate = null;
  let endDate = null;
  if (filters.dateRange !== 'all') {
    startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    startDate.setDate(startDate.getDate() - rangeDays[filters.dateRange] + 1);
    endDate = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59, 999);
  }
  return orders
    .filter((order) => {
      const matchesSearch =
        !query ||
        order.id.toLocaleLowerCase().includes(query) ||
        order.customer.toLocaleLowerCase().includes(query) ||
        order.email.toLocaleLowerCase().includes(query);
      const matchesOrderStatus =
        filters.orderStatus === 'All statuses' || order.orderStatus === filters.orderStatus;
      const matchesPaymentStatus =
        filters.paymentStatus === 'All payments' || order.paymentStatus === filters.paymentStatus;
      const matchesDate =
        !startDate || (order.date >= startDate && (!endDate || order.date <= endDate));
      return matchesSearch && matchesOrderStatus && matchesPaymentStatus && matchesDate;
    })
    .sort((first, second) => {
      const comparison =
        sort.key === 'date'
          ? first.date.getTime() - second.date.getTime()
          : sort.key === 'amount'
            ? first.amount - second.amount
            : first.id.localeCompare(second.id);
      return sort.direction === 'asc' ? comparison : -comparison;
    });
}
function isOrderStatus(value) {
  return (
    value === 'Pending' ||
    value === 'Processing' ||
    value === 'Shipped' ||
    value === 'Delivered' ||
    value === 'Cancelled'
  );
}
function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function parseHistory(value) {
  if (!Array.isArray(value)) return null;
  const events = [];
  for (const entry of value) {
    if (
      !isRecord(entry) ||
      !isOrderStatus(entry.status) ||
      typeof entry.at !== 'string' ||
      Number.isNaN(Date.parse(entry.at))
    )
      return null;
    events.push({ status: entry.status, at: entry.at });
  }
  return events.length ? events : null;
}
/**
 * Orders follow Pending → Processing → Shipped → Delivered. Cancellation is
 * allowed from Pending or Processing and is terminal. Persisted histories are
 * accepted only when every event follows that lifecycle and ends at the saved
 * status; incomplete legacy histories fall back to the fixture history.
 */
export function isValidOrderHistory(history, currentStatus, orderDate, now = Date.now()) {
  if (!history.length || history.at(-1)?.status !== currentStatus) return false;
  if (history[0].status !== 'Pending') return false;
  let previousAt = orderDate.getTime();
  for (let index = 0; index < history.length; index += 1) {
    const event = history[index];
    const at = Date.parse(event.at);
    if (!Number.isFinite(at) || at < previousAt || at > now) return false;
    if (index > 0 && !transitions[history[index - 1].status].includes(event.status)) return false;
    previousAt = at;
  }
  return true;
}
export function loadOrders(baseOrders, storage) {
  try {
    const targetStorage =
      storage ?? (typeof window === 'undefined' ? undefined : window.localStorage);
    const serialized = targetStorage?.getItem(storageKey);
    if (!serialized) return baseOrders;
    const parsed = JSON.parse(serialized);
    if (!Array.isArray(parsed)) return baseOrders;
    const persisted = new Map();
    for (const entry of parsed) {
      if (!isRecord(entry) || typeof entry.id !== 'string' || !isOrderStatus(entry.orderStatus))
        continue;
      const history = parseHistory(entry.statusHistory);
      if (history)
        persisted.set(entry.id, {
          id: entry.id,
          orderStatus: entry.orderStatus,
          statusHistory: history,
        });
    }
    return baseOrders.map((order) => {
      const stored = persisted.get(order.id);
      return stored && isValidOrderHistory(stored.statusHistory, stored.orderStatus, order.date)
        ? { ...order, orderStatus: stored.orderStatus, statusHistory: stored.statusHistory }
        : order;
    });
  } catch {
    return baseOrders;
  }
}
export function saveOrders(orders, storage) {
  const targetStorage = storage ?? window.localStorage;
  const state = orders.map(({ id, orderStatus, statusHistory }) => ({
    id,
    orderStatus,
    statusHistory,
  }));
  targetStorage.setItem(storageKey, JSON.stringify(state));
}
export function createOrderStatusEvent(status, at = new Date()) {
  const iso = toSafeIsoString(at, new Date().toISOString());
  return { status, at: iso, timestamp: iso };
}
export function buildInitialStatusHistory(status, at = new Date()) {
  const lifecycle = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  const index = lifecycle.indexOf(status);
  if (index <= 0) {
    return [createOrderStatusEvent('Pending', at)];
  }
  return lifecycle
    .slice(0, index + 1)
    .map((stage, step) => createOrderStatusEvent(stage, new Date(at.getTime() + step * 1000)));
}
export function buildOrdersCsv(orders) {
  const headers = [
    'Order ID',
    'Customer',
    'Customer email',
    'Order date',
    'Item count',
    'Total amount',
    'Payment method',
    'Payment status',
    'Order status',
  ];
  const rows = orders.map((order) => [
    order.id,
    order.customer,
    order.email,
    toSafeIsoString(order.date),
    order.items.reduce((count, item) => count + item.quantity, 0),
    order.amount.toFixed(2),
    order.paymentMethod,
    order.paymentStatus,
    order.orderStatus,
  ]);
  return serializeCsvRows([headers, ...rows]);
}
export function downloadOrdersCsv(orders) {
  downloadCsvFile(
    `nexus-orders-${new Date().toISOString().slice(0, 10)}.csv`,
    buildOrdersCsv(orders),
  );
}
