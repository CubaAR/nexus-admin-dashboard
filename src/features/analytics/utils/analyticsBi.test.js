import { describe, expect, it } from 'vitest';
import {
  buildRevenueAovSeries,
  computeBiKpis,
  computeCatalogPulse,
  computeFulfillmentFunnel,
  computePaymentBreakdown,
  computeTopCustomers,
  filterOrdersByRange,
} from './analyticsBi';

const today = new Date('2026-06-15T12:00:00.000Z');

const sampleCustomers = [
  {
    dbId: 'cust-1',
    id: 'CUS-101',
    name: 'Aarav Mehta',
    email: 'aarav@example.com',
    status: 'Active',
  },
  {
    dbId: 'cust-2',
    id: 'CUS-102',
    name: 'Priya Nair',
    email: 'priya@example.com',
    status: 'Active',
  },
  {
    dbId: 'cust-3',
    id: 'CUS-103',
    name: 'Rohan Kapoor',
    email: 'rohan@example.com',
    status: 'Inactive',
  },
];

const sampleOrders = [
  {
    id: 'ORD-1',
    customerId: 'cust-1',
    customer: 'Aarav Mehta',
    email: 'aarav@example.com',
    date: new Date('2026-06-14T10:00:00.000Z'),
    amount: 2000,
    paymentMethod: 'UPI',
    orderStatus: 'Delivered',
    items: [{ sku: 'SKU-1', category: 'Electronics', quantity: 1, unitPrice: 2000 }],
  },
  {
    id: 'ORD-2',
    customerId: 'cust-1',
    customer: 'Aarav Mehta',
    email: 'aarav@example.com',
    date: new Date('2026-06-10T10:00:00.000Z'),
    amount: 4000,
    paymentMethod: 'Credit Card ending 4242',
    orderStatus: 'Shipped',
    items: [{ sku: 'SKU-2', category: 'Accessories', quantity: 2, unitPrice: 2000 }],
  },
  {
    id: 'ORD-3',
    customerId: 'cust-2',
    customer: 'Priya Nair',
    email: 'priya@example.com',
    date: new Date('2026-06-12T10:00:00.000Z'),
    amount: 1500,
    paymentMethod: 'UPI',
    orderStatus: 'Pending',
    items: [{ sku: 'SKU-1', category: 'Electronics', quantity: 1, unitPrice: 1500 }],
  },
  {
    id: 'ORD-4',
    customerId: 'cust-3',
    customer: 'Rohan Kapoor',
    email: 'rohan@example.com',
    date: new Date('2026-06-13T10:00:00.000Z'),
    amount: 5000,
    paymentMethod: 'Net Banking',
    orderStatus: 'Cancelled',
    items: [{ sku: 'SKU-3', category: 'Audio', quantity: 1, unitPrice: 5000 }],
  },
  {
    id: 'ORD-5',
    customerId: 'cust-2',
    customer: 'Priya Nair',
    email: 'priya@example.com',
    date: new Date('2026-05-01T10:00:00.000Z'),
    amount: 3000,
    paymentMethod: 'UPI',
    orderStatus: 'Delivered',
    items: [{ sku: 'SKU-1', category: 'Electronics', quantity: 1, unitPrice: 3000 }],
  },
];

describe('analyticsBi calculations', () => {
  it('computes net revenue excluding cancelled, repeat rate, AOV, and fulfillment rate', () => {
    const { currentOrders, previousOrders } = filterOrdersByRange(sampleOrders, '30d', today);
    expect(currentOrders).toHaveLength(4);
    expect(previousOrders).toHaveLength(1);

    const kpis = computeBiKpis({
      currentOrders,
      previousOrders,
      allOrders: sampleOrders,
      customers: sampleCustomers,
    });

    expect(kpis.netRevenue).toBe(7500);
    expect(kpis.activeOrdersCount).toBe(3);
    expect(kpis.aov).toBe(2500);
    expect(kpis.repeatCustomerCount).toBe(2);
    expect(kpis.totalCustomersCount).toBe(3);
    expect(kpis.repeatCustomerRate).toBeCloseTo(66.67, 1);
    expect(kpis.deliveredCount).toBe(1);
    expect(kpis.totalOrdersCount).toBe(4);
    expect(kpis.fulfillmentRate).toBe(25);
  });

  it('builds the fulfillment funnel with counts, percentages, and cancelled rate', () => {
    const { currentOrders } = filterOrdersByRange(sampleOrders, '30d', today);
    const funnel = computeFulfillmentFunnel(currentOrders);

    expect(funnel.total).toBe(4);
    expect(funnel.stages.map((stage) => [stage.status, stage.count, stage.percentage])).toEqual([
      ['Pending', 1, 25],
      ['Processing', 0, 0],
      ['Shipped', 1, 25],
      ['Delivered', 1, 25],
    ]);
    expect(funnel.cancelled).toEqual({
      status: 'Cancelled',
      count: 1,
      amount: 5000,
      percentage: 25,
    });
  });

  it('builds revenue and AOV series excluding cancelled orders', () => {
    const { currentOrders } = filterOrdersByRange(sampleOrders, '7d', today);
    const series = buildRevenueAovSeries(currentOrders, '7d', today);

    expect(series).toHaveLength(7);
    const totalSeriesRevenue = series.reduce((sum, point) => sum + point.netRevenue, 0);
    expect(totalSeriesRevenue).toBe(7500);
  });

  it('ranks top revenue customers and computes payment breakdown without cancelled orders', () => {
    const { currentOrders } = filterOrdersByRange(sampleOrders, '30d', today);
    const topCustomers = computeTopCustomers(currentOrders, sampleCustomers, 5);

    expect(topCustomers).toHaveLength(2);
    expect(topCustomers[0].name).toBe('Aarav Mehta');
    expect(topCustomers[0].orderCount).toBe(2);
    expect(topCustomers[0].totalSpend).toBe(6000);
    expect(topCustomers[0].aov).toBe(3000);

    const payments = computePaymentBreakdown(currentOrders);
    expect(payments.map((p) => [p.name, p.amount, p.count])).toEqual([
      ['Credit Card', 4000, 1],
      ['UPI', 3500, 2],
    ]);
  });

  it('summarizes live catalog pulse alongside current orders', () => {
    const { currentOrders } = filterOrdersByRange(sampleOrders, '30d', today);
    const pulse = computeCatalogPulse(
      [
        { status: 'Active', stock: 4 },
        { status: 'Active', stock: 0 },
        { status: 'Draft', stock: 25 },
        { status: 'Archived', stock: 0 },
      ],
      currentOrders,
    );

    expect(pulse).toEqual({
      totalSkus: 4,
      activeSkus: 2,
      lowStockSkus: 1,
      outOfStockSkus: 1,
      topCategory: 'Accessories',
    });
  });
});
