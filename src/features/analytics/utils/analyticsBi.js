import { LOW_STOCK_THRESHOLD } from '../../../shared/constants/management';
import { formatDate, toValidDate } from '../../../shared/utils/formatters';
import { percentageChange } from '../../../shared/utils/metrics';
import { dateRangeOptions } from '../../overview/utils/analytics';

const PAYMENT_PALETTE = ['#6366f1', '#10b981', '#f59e0b', '#06b6d4', '#ec4899', '#8b5cf6'];
const FUNNEL_STAGES = ['Pending', 'Processing', 'Shipped', 'Delivered'];

export function filterOrdersByRange(orders = [], range = '30d', today = new Date()) {
  const option = dateRangeOptions.find((item) => item.value === range) ?? dateRangeOptions[1];
  const days = option.days;
  const currentEnd = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
    23,
    59,
    59,
    999,
  );
  const currentStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - days + 1,
    0,
    0,
    0,
    0,
  );
  const previousStart = new Date(
    currentStart.getFullYear(),
    currentStart.getMonth(),
    currentStart.getDate() - days,
    0,
    0,
    0,
    0,
  );

  const currentOrders = [];
  const previousOrders = [];

  for (const order of orders) {
    const orderDate = toValidDate(order.date ?? order.orderDate ?? order.createdAt);
    if (!orderDate) continue;
    if (orderDate >= currentStart && orderDate <= currentEnd) {
      currentOrders.push(order);
    } else if (orderDate >= previousStart && orderDate < currentStart) {
      previousOrders.push(order);
    }
  }

  return {
    currentOrders,
    previousOrders,
    rangeLabel: option.label,
    days,
  };
}

export function computeBiKpis({
  currentOrders = [],
  previousOrders = [],
  allOrders = [],
  customers = [],
}) {
  const activeCurrent = currentOrders.filter((order) => order.orderStatus !== 'Cancelled');
  const activePrevious = previousOrders.filter((order) => order.orderStatus !== 'Cancelled');

  const netRevenue = activeCurrent.reduce((sum, order) => sum + order.amount, 0);
  const previousNetRevenue = activePrevious.reduce((sum, order) => sum + order.amount, 0);
  const netRevenueChange = percentageChange(netRevenue, previousNetRevenue);

  const activeOrdersCount = activeCurrent.length;
  const aov = activeOrdersCount ? netRevenue / activeOrdersCount : 0;
  const previousAov = activePrevious.length ? previousNetRevenue / activePrevious.length : 0;
  const aovChange = percentageChange(aov, previousAov);

  const byDbId = new Map();
  const byEmail = new Map();
  const countsByCustomer = new Map();

  for (const customer of customers) {
    const key = customer.dbId || customer.id || customer.email.toLowerCase();
    if (customer.dbId) byDbId.set(customer.dbId, key);
    if (customer.email) byEmail.set(customer.email.toLowerCase(), key);
    countsByCustomer.set(key, 0);
  }

  for (const order of allOrders) {
    if (order.orderStatus === 'Cancelled') continue;
    const matchedKey =
      (order.customerId ? byDbId.get(order.customerId) : undefined) ??
      (order.email ? byEmail.get(order.email.toLowerCase()) : undefined);
    if (matchedKey) {
      countsByCustomer.set(matchedKey, (countsByCustomer.get(matchedKey) ?? 0) + 1);
    }
  }

  const totalCustomersCount = customers.length;
  const repeatCustomerCount = [...countsByCustomer.values()].filter((count) => count > 1).length;
  const repeatCustomerRate = totalCustomersCount
    ? (repeatCustomerCount / totalCustomersCount) * 100
    : 0;

  const totalOrdersCount = currentOrders.length;
  const deliveredCount = currentOrders.filter((order) => order.orderStatus === 'Delivered').length;
  const fulfillmentRate = totalOrdersCount ? (deliveredCount / totalOrdersCount) * 100 : 0;

  const prevTotalOrdersCount = previousOrders.length;
  const prevDeliveredCount = previousOrders.filter(
    (order) => order.orderStatus === 'Delivered',
  ).length;
  const previousFulfillmentRate = prevTotalOrdersCount
    ? (prevDeliveredCount / prevTotalOrdersCount) * 100
    : 0;

  return {
    netRevenue,
    previousNetRevenue,
    netRevenueChange,
    activeOrdersCount,
    repeatCustomerRate,
    repeatCustomerCount,
    totalCustomersCount,
    aov,
    previousAov,
    aovChange,
    deliveredCount,
    totalOrdersCount,
    fulfillmentRate,
    fulfillmentRateDelta: fulfillmentRate - previousFulfillmentRate,
  };
}

export function computeFulfillmentFunnel(currentOrders = []) {
  const total = currentOrders.length;
  const buckets = new Map(
    [...FUNNEL_STAGES, 'Cancelled'].map((status) => [status, { status, count: 0, amount: 0 }]),
  );

  for (const order of currentOrders) {
    const entry = buckets.get(order.orderStatus);
    if (!entry) continue;
    entry.count += 1;
    entry.amount += order.amount;
  }

  const toStage = (status) => {
    const entry = buckets.get(status) ?? { status, count: 0, amount: 0 };
    return {
      status: entry.status,
      count: entry.count,
      amount: entry.amount,
      percentage: total ? (entry.count / total) * 100 : 0,
    };
  };

  return {
    total,
    stages: FUNNEL_STAGES.map(toStage),
    cancelled: toStage('Cancelled'),
  };
}

export function buildRevenueAovSeries(currentOrders = [], range = '30d', today = new Date()) {
  const activeOrders = currentOrders.filter((order) => order.orderStatus !== 'Cancelled');
  if (!activeOrders.length) return [];

  if (range === '12m') {
    const monthBuckets = new Map();
    for (let offset = 11; offset >= 0; offset -= 1) {
      const monthDate = new Date(today.getFullYear(), today.getMonth() - offset, 1);
      const key = `${monthDate.getFullYear()}-${monthDate.getMonth()}`;
      monthBuckets.set(key, {
        label: formatDate(monthDate, { month: 'short', year: '2-digit' }),
        netRevenue: 0,
        orders: 0,
      });
    }
    for (const order of activeOrders) {
      const orderDate = toValidDate(order.date ?? order.orderDate ?? order.createdAt);
      if (!orderDate) continue;
      const key = `${orderDate.getFullYear()}-${orderDate.getMonth()}`;
      const bucket = monthBuckets.get(key);
      if (!bucket) continue;
      bucket.netRevenue += order.amount;
      bucket.orders += 1;
    }
    return [...monthBuckets.values()].map((bucket) => ({
      ...bucket,
      aov: bucket.orders ? bucket.netRevenue / bucket.orders : 0,
    }));
  }

  const days = dateRangeOptions.find((item) => item.value === range)?.days ?? 30;
  const dayBuckets = new Map();
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const dayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const key = dayDate.getTime();
    dayBuckets.set(key, {
      label: formatDate(dayDate, { month: 'short', day: 'numeric' }),
      netRevenue: 0,
      orders: 0,
    });
  }

  for (const order of activeOrders) {
    const orderDate = toValidDate(order.date ?? order.orderDate ?? order.createdAt);
    if (!orderDate) continue;
    const key = new Date(
      orderDate.getFullYear(),
      orderDate.getMonth(),
      orderDate.getDate(),
    ).getTime();
    const bucket = dayBuckets.get(key);
    if (!bucket) continue;
    bucket.netRevenue += order.amount;
    bucket.orders += 1;
  }

  return [...dayBuckets.values()].map((bucket) => ({
    ...bucket,
    aov: bucket.orders ? bucket.netRevenue / bucket.orders : 0,
  }));
}

export function computeTopCustomers(currentOrders = [], customers = [], limit = 6) {
  const byDbId = new Map();
  const byEmail = new Map();
  for (const customer of customers) {
    if (customer.dbId) byDbId.set(customer.dbId, customer);
    if (customer.email) byEmail.set(customer.email.toLowerCase(), customer);
  }

  const leaderboard = new Map();

  for (const order of currentOrders) {
    if (order.orderStatus === 'Cancelled') continue;
    const emailLower = String(order.email ?? '').toLowerCase();
    const matched =
      (order.customerId ? byDbId.get(order.customerId) : undefined) ?? byEmail.get(emailLower);
    const key = matched
      ? matched.dbId || matched.id || matched.email.toLowerCase()
      : emailLower || order.customer;

    const orderDate = toValidDate(order.date ?? order.orderDate ?? order.createdAt);
    const existing = leaderboard.get(key) ?? {
      key,
      id: matched?.id ?? 'Guest',
      name: matched?.name ?? order.customer ?? 'Customer',
      email: matched?.email ?? order.email ?? '',
      status: matched?.status ?? 'Active',
      orderCount: 0,
      totalSpend: 0,
      lastOrderDate: null,
    };

    existing.orderCount += 1;
    existing.totalSpend += order.amount;
    if (orderDate && (!existing.lastOrderDate || orderDate > existing.lastOrderDate)) {
      existing.lastOrderDate = orderDate;
    }

    leaderboard.set(key, existing);
  }

  return [...leaderboard.values()]
    .map((entry) => ({
      ...entry,
      aov: entry.orderCount ? entry.totalSpend / entry.orderCount : 0,
    }))
    .sort((a, b) => {
      if (b.totalSpend !== a.totalSpend) return b.totalSpend - a.totalSpend;
      if (b.orderCount !== a.orderCount) return b.orderCount - a.orderCount;
      return (b.lastOrderDate?.getTime() ?? 0) - (a.lastOrderDate?.getTime() ?? 0);
    })
    .slice(0, limit);
}

function normalizePaymentLabel(paymentMethod) {
  const raw = String(paymentMethod ?? '').trim();
  if (!raw) return 'Other';
  const endingIndex = raw.toLowerCase().indexOf(' ending ');
  return endingIndex > 0 ? raw.slice(0, endingIndex) : raw;
}

export function computePaymentBreakdown(currentOrders = []) {
  const totals = new Map();
  let totalAmount = 0;

  for (const order of currentOrders) {
    if (order.orderStatus === 'Cancelled') continue;
    const method = normalizePaymentLabel(order.paymentMethod);
    const entry = totals.get(method) ?? { name: method, amount: 0, count: 0 };
    entry.amount += order.amount;
    entry.count += 1;
    totalAmount += order.amount;
    totals.set(method, entry);
  }

  return [...totals.values()]
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .map((item, index) => ({
      ...item,
      percentage: totalAmount ? (item.amount / totalAmount) * 100 : 0,
      color: PAYMENT_PALETTE[index % PAYMENT_PALETTE.length],
    }));
}

export function computeCatalogPulse(products = [], currentOrders = []) {
  let activeSkus = 0;
  let lowStockSkus = 0;
  let outOfStockSkus = 0;

  for (const product of products) {
    if (product.status === 'Active') activeSkus += 1;
    if (product.status !== 'Archived') {
      if (product.stock === 0) outOfStockSkus += 1;
      else if (product.stock <= LOW_STOCK_THRESHOLD) lowStockSkus += 1;
    }
  }

  const categoryRevenue = new Map();
  for (const order of currentOrders) {
    if (order.orderStatus === 'Cancelled') continue;
    for (const item of order.items ?? []) {
      const category = item.category?.trim() || 'Uncategorized';
      categoryRevenue.set(
        category,
        (categoryRevenue.get(category) ?? 0) + item.quantity * item.unitPrice,
      );
    }
  }

  const topCategoryEntry = [...categoryRevenue.entries()].sort((a, b) => b[1] - a[1])[0] ?? null;

  return {
    totalSkus: products.length,
    activeSkus,
    lowStockSkus,
    outOfStockSkus,
    topCategory: topCategoryEntry ? topCategoryEntry[0] : '—',
  };
}
