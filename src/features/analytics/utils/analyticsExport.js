import { serializeCsvRows } from '../../../shared/utils/csv';
import { exactCurrency, formatDate } from '../../../shared/utils/formatters';

export function makeAnalyticsCsv({ rangeLabel, kpis, funnel, topCustomers }) {
  const rows = [
    ['Analytics Business Intelligence Report', rangeLabel],
    ['Metric', 'Value', 'Comparison / Context'],
    [
      'Net Revenue (excl. Cancelled)',
      exactCurrency.format(kpis.netRevenue),
      `${kpis.netRevenueChange >= 0 ? '+' : ''}${kpis.netRevenueChange.toFixed(1)}% vs previous period`,
    ],
    [
      'Repeat Customer Rate',
      `${kpis.repeatCustomerRate.toFixed(1)}%`,
      `${kpis.repeatCustomerCount} of ${kpis.totalCustomersCount} customers (>1 order)`,
    ],
    [
      'Average Order Value (AOV)',
      exactCurrency.format(kpis.aov),
      `${kpis.aovChange >= 0 ? '+' : ''}${kpis.aovChange.toFixed(1)}% vs previous period`,
    ],
    [
      'Fulfillment Completion Rate',
      `${kpis.fulfillmentRate.toFixed(1)}%`,
      `${kpis.deliveredCount} of ${kpis.totalOrdersCount} delivered`,
    ],
    [],
    ['Order Fulfillment Funnel', 'Count', 'Share', 'Order Value'],
    ...funnel.stages.map((stage) => [
      stage.status,
      stage.count,
      `${stage.percentage.toFixed(1)}%`,
      exactCurrency.format(stage.amount),
    ]),
    [
      'Cancelled',
      funnel.cancelled.count,
      `${funnel.cancelled.percentage.toFixed(1)}%`,
      exactCurrency.format(funnel.cancelled.amount),
    ],
    [],
    ['Top Revenue Customers', 'Email', 'Orders', 'AOV', 'Last Order', 'Total Spend'],
    ...topCustomers.map((customer) => [
      customer.name,
      customer.email,
      customer.orderCount,
      exactCurrency.format(customer.aov),
      formatDate(customer.lastOrderDate, { month: 'short', day: 'numeric', year: 'numeric' }),
      exactCurrency.format(customer.totalSpend),
    ]),
  ];
  return serializeCsvRows(rows);
}
