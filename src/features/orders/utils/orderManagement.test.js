import { describe, expect, it } from 'vitest';
import {
  buildInitialStatusHistory,
  buildOrdersCsv,
  createOrderStatusEvent,
  filterAndSortOrders,
  getAllowedTransitions,
  getOrdersPageCount,
  isValidOrderHistory,
  paginateOrders,
  summarizeOrders,
} from './orderManagement';

function makeOrder(overrides = {}) {
  return {
    id: 'ORD-1001',
    customer: 'Aarav Mehta',
    email: 'aarav@example.com',
    date: new Date('2026-05-10T10:00:00.000Z'),
    amount: 4500,
    paymentMethod: 'Card',
    paymentStatus: 'Paid',
    orderStatus: 'Pending',
    items: [
      { sku: 'NX-1', name: 'Keyboard', quantity: 2, unitPrice: 1500 },
      { sku: 'NX-2', name: 'Mouse', quantity: 1, unitPrice: 1500 },
    ],
    statusHistory: [
      { status: 'Pending', at: '2026-05-10T10:00:00.000Z', timestamp: '2026-05-10T10:00:00.000Z' },
    ],
    ...overrides,
  };
}

describe('orderManagement utilities', () => {
  it('enforces allowed order status transitions', () => {
    expect(getAllowedTransitions('Pending')).toEqual(['Processing', 'Cancelled']);
    expect(getAllowedTransitions('Processing')).toEqual(['Shipped', 'Cancelled']);
    expect(getAllowedTransitions('Shipped')).toEqual(['Delivered']);
    expect(getAllowedTransitions('Delivered')).toEqual([]);
    expect(getAllowedTransitions('Cancelled')).toEqual([]);
  });

  it('computes page counts, slices pages, and summarizes orders', () => {
    const orders = [
      makeOrder({ id: 'ORD-1', orderStatus: 'Pending', amount: 1000 }),
      makeOrder({ id: 'ORD-2', orderStatus: 'Delivered', amount: 2500 }),
      makeOrder({ id: 'ORD-3', orderStatus: 'Processing', amount: 500 }),
    ];

    expect(getOrdersPageCount(3, 2)).toBe(2);
    expect(getOrdersPageCount(3, 0)).toBe(0);
    expect(paginateOrders(orders, 1, 2).map((o) => o.id)).toEqual(['ORD-3']);
    expect(paginateOrders(orders, 0, 0)).toEqual([]);
    expect(summarizeOrders(orders)).toEqual({
      totalOrders: 3,
      pendingOrders: 1,
      completedOrders: 1,
      totalValue: 4000,
    });
  });

  it('filters by search, status, payment, and date range, then sorts', () => {
    const today = new Date('2026-05-12T12:00:00.000Z');
    const orders = [
      makeOrder({
        id: 'ORD-1',
        customer: 'Aarav Mehta',
        email: 'aarav@example.com',
        date: new Date('2026-05-11T09:00:00.000Z'),
        amount: 1200,
        orderStatus: 'Processing',
        paymentStatus: 'Paid',
      }),
      makeOrder({
        id: 'ORD-2',
        customer: 'Diya Kapoor',
        email: 'diya@example.com',
        date: new Date('2026-05-12T09:00:00.000Z'),
        amount: 3400,
        orderStatus: 'Processing',
        paymentStatus: 'Paid',
      }),
      makeOrder({
        id: 'ORD-3',
        customer: 'Kabir Sen',
        email: 'kabir@example.com',
        date: new Date('2026-03-01T09:00:00.000Z'),
        amount: 5000,
        orderStatus: 'Pending',
        paymentStatus: 'Unpaid',
      }),
    ];

    const filtered = filterAndSortOrders(
      orders,
      {
        search: 'example.com',
        orderStatus: 'Processing',
        paymentStatus: 'Paid',
        dateRange: '7d',
      },
      { key: 'amount', direction: 'desc' },
      today,
    );

    expect(filtered.map((o) => o.id)).toEqual(['ORD-2', 'ORD-1']);
  });

  it('validates status histories and builds status events cleanly', () => {
    const orderDate = new Date('2026-05-10T10:00:00.000Z');
    const now = Date.parse('2026-05-12T10:00:00.000Z');

    const history = buildInitialStatusHistory('Processing', orderDate);
    expect(history).toHaveLength(2);
    expect(isValidOrderHistory(history, 'Processing', orderDate, now)).toBe(true);
    expect(isValidOrderHistory(history, 'Delivered', orderDate, now)).toBe(false);

    const badJump = [
      createOrderStatusEvent('Pending', orderDate),
      createOrderStatusEvent('Delivered', new Date('2026-05-10T11:00:00.000Z')),
    ];
    expect(isValidOrderHistory(badJump, 'Delivered', orderDate, now)).toBe(false);
  });

  it('builds CSV output with item counts and formula protection', () => {
    const csv = buildOrdersCsv([
      makeOrder({
        customer: '=EVIL()',
        amount: 4500,
      }),
    ]);
    expect(csv).toContain('"Order ID","Customer","Customer email"');
    expect(csv).toContain('"\'=EVIL()"');
    expect(csv).toContain('"3","4500.00"');
  });
});
