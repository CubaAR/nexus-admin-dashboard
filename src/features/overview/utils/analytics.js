import { serializeCsvRows } from '../../../shared/utils/csv';
import { exactCurrency, formatDate, toValidDate } from '../../../shared/utils/formatters';
import { percentageChange } from '../../../shared/utils/metrics';

export const dateRangeOptions = [
  { value: '7d', label: 'Last 7 days', days: 7 },
  { value: '30d', label: 'Last 30 days', days: 30 },
  { value: '90d', label: 'Last 90 days', days: 90 },
  { value: '12m', label: 'Last 12 months', days: 365 },
];

const CHART_PALETTE = ['#6c63e8', '#44b7a2', '#f2a65a', '#ef7e96', '#57a0d3', '#d783b2', '#9b8a62'];

export function createDailyMetrics(today = new Date(), orders = []) {
  const daily = new Map();
  for (const order of orders) {
    const orderDate = toValidDate(order.date ?? order.orderDate ?? order.createdAt);
    if (!orderDate) continue;
    const key = new Date(
      orderDate.getFullYear(),
      orderDate.getMonth(),
      orderDate.getDate(),
    ).getTime();
    const row = daily.get(key) ?? { revenue: 0, orders: 0, customers: new Set() };
    row.revenue += order.amount;
    row.orders += 1;
    row.customers.add(order.email.toLowerCase());
    daily.set(key, row);
  }
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  return Array.from({ length: 730 }, (_, index) => {
    const date = new Date(end);
    date.setDate(end.getDate() - 729 + index);
    const row = daily.get(new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime());
    return {
      date,
      revenue: row?.revenue ?? 0,
      orders: row?.orders ?? 0,
      customers: row?.customers.size ?? 0,
    };
  });
}

function sumMetrics(rows) {
  const totals = rows.reduce(
    (acc, row) => ({
      revenue: acc.revenue + row.revenue,
      orders: acc.orders + row.orders,
      customers: acc.customers + row.customers,
    }),
    { revenue: 0, orders: 0, customers: 0 },
  );
  return {
    revenue: totals.revenue,
    orders: totals.orders,
    customers: totals.customers,
    aov: totals.orders ? totals.revenue / totals.orders : 0,
  };
}

function trendValues(rows, key) {
  const count = Math.min(10, rows.length);
  return Array.from({ length: count }, (_, index) => {
    const start = Math.floor((index * rows.length) / count);
    const end = Math.max(start + 1, Math.floor(((index + 1) * rows.length) / count));
    const slice = rows.slice(start, end);
    if (key === 'aov') {
      const sum = sumMetrics(slice);
      return sum.aov;
    }
    return slice.reduce((total, item) => total + item[key], 0);
  });
}

function makeSeries(rows, range, key) {
  if (!rows.some((row) => row.orders > 0)) return [];
  if (range === '12m') {
    const monthly = new Map();
    for (const row of rows) {
      const monthKey = `${row.date.getFullYear()}-${row.date.getMonth()}`;
      monthly.set(monthKey, (monthly.get(monthKey) ?? 0) + row[key]);
    }
    return [...monthly.entries()].map(([monthKey, value]) => {
      const [year, month] = monthKey.split('-').map(Number);
      return { label: formatDate(new Date(year, month, 1), { month: 'short' }), [key]: value };
    });
  }
  return rows.map((row) => ({
    label: formatDate(row.date, { month: 'short', day: 'numeric' }),
    [key]: row[key],
  }));
}

export function comparePeriods(data, range, today = new Date()) {
  const days = dateRangeOptions.find((option) => option.value === range)?.days ?? 30;
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  const currentStart = new Date(end);
  currentStart.setDate(end.getDate() - days + 1);
  const previousStart = new Date(currentStart);
  previousStart.setDate(currentStart.getDate() - days);
  const currentRows = data.filter((row) => row.date >= currentStart && row.date <= end);
  const previousRows = data.filter((row) => row.date >= previousStart && row.date < currentStart);
  const current = sumMetrics(currentRows);
  const previous = sumMetrics(previousRows);
  return {
    current,
    previous,
    revenueTrend: trendValues(currentRows, 'revenue'),
    ordersTrend: trendValues(currentRows, 'orders'),
    customersTrend: trendValues(currentRows, 'customers'),
    aovTrend: trendValues(currentRows, 'aov'),
    revenueSeries: makeSeries(currentRows, range, 'revenue'),
    ordersSeries: makeSeries(currentRows, range, 'orders'),
  };
}

export function categorySales(orders) {
  const totals = new Map();
  for (const order of orders) {
    const itemSubtotal = order.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    let allocated = 0;
    order.items.forEach((item, index) => {
      const itemValue = item.quantity * item.unitPrice;
      const amount =
        index === order.items.length - 1
          ? order.amount - allocated
          : itemSubtotal
            ? Math.round((order.amount * itemValue) / itemSubtotal)
            : 0;
      allocated += amount;
      const categoryName = item.category?.trim() || 'Uncategorized';
      totals.set(categoryName, (totals.get(categoryName) ?? 0) + amount);
    });
  }
  return [...totals.entries()]
    .filter(([, amount]) => amount > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([name, amount], index) => ({
      name,
      amount,
      color: CHART_PALETTE[index % CHART_PALETTE.length],
    }));
}

function normalizePaymentLabel(paymentMethod) {
  const raw = String(paymentMethod ?? '').trim();
  if (!raw) return 'Other';
  const endingIndex = raw.toLowerCase().indexOf(' ending ');
  return endingIndex > 0 ? raw.slice(0, endingIndex) : raw;
}

export function paymentMethodSales(orders) {
  const totals = new Map();
  for (const order of orders) {
    const method = normalizePaymentLabel(order.paymentMethod);
    totals.set(method, (totals.get(method) ?? 0) + order.amount);
  }
  return [...totals.entries()]
    .filter(([, amount]) => amount > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([name, amount], index) => ({
      name,
      amount,
      color: CHART_PALETTE[index % CHART_PALETTE.length],
    }));
}

export function recentOrdersFromRecords(orders, limit = 8) {
  return [...orders]
    .sort((first, second) => second.date.getTime() - first.date.getTime())
    .slice(0, limit);
}

export function topProductsFromOrders(orders, limit = 5) {
  const totals = new Map();
  for (const order of orders)
    for (const item of order.items) {
      const current = totals.get(item.sku) ?? {
        name: item.name,
        category: item.category,
        units: 0,
        revenue: 0,
      };
      current.units += item.quantity;
      current.revenue += item.quantity * item.unitPrice;
      totals.set(item.sku, current);
    }
  return [...totals.values()]
    .sort((first, second) => second.revenue - first.revenue)
    .slice(0, limit);
}

export function orderActivityFromRecords(orders, limit = 5) {
  return orders
    .flatMap((order) => {
      const fallbackDate = toValidDate(order.date ?? order.orderDate ?? order.createdAt);
      const history =
        Array.isArray(order.statusHistory) && order.statusHistory.length
          ? order.statusHistory
          : fallbackDate
            ? [{ status: order.orderStatus || 'Pending', at: fallbackDate.toISOString() }]
            : [];
      return history
        .map((event, index) => {
          const eventDate = toValidDate(
            event?.at ?? event?.timestamp ?? event?.changedAt ?? event?.date ?? event?.createdAt,
            fallbackDate,
          );
          if (!eventDate) return null;
          const status = event?.status || order.orderStatus || 'Pending';
          return {
            id: `${order.id}-${index}`,
            title: status === 'Pending' ? 'Order placed' : `Order ${status.toLowerCase()}`,
            detail: `${order.customer} · Order ${order.id}`,
            date: eventDate,
            kind: status === 'Delivered' ? 'complete' : 'order',
          };
        })
        .filter(Boolean);
    })
    .sort((first, second) => second.date.getTime() - first.date.getTime())
    .slice(0, limit);
}

export function makeSummaryCsv(rangeLabel, metrics) {
  const rows = [
    ['Date range', rangeLabel],
    ['Metric', 'Current period', 'Previous period', 'Change'],
    [
      'Gross order value',
      exactCurrency.format(metrics.current.revenue),
      exactCurrency.format(metrics.previous.revenue),
      `${percentageChange(metrics.current.revenue, metrics.previous.revenue).toFixed(1)}%`,
    ],
    [
      'Total Orders',
      metrics.current.orders,
      metrics.previous.orders,
      `${percentageChange(metrics.current.orders, metrics.previous.orders).toFixed(1)}%`,
    ],
    [
      'Total Customers',
      metrics.current.customers,
      metrics.previous.customers,
      `${percentageChange(metrics.current.customers, metrics.previous.customers).toFixed(1)}%`,
    ],
    [
      'Average order value',
      exactCurrency.format(metrics.current.aov),
      exactCurrency.format(metrics.previous.aov),
      `${percentageChange(metrics.current.aov, metrics.previous.aov).toFixed(1)}%`,
    ],
  ];
  return serializeCsvRows(rows);
}
