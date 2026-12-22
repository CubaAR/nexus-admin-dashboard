import { dateRangeOptions } from '../../overview/utils/analytics';
import { serializeCsvRows } from '../../../shared/utils/csv';
import { exactCurrency } from '../../../shared/utils/formatters';

export function getReportRows(data, range, today = new Date()) {
  const days = dateRangeOptions.find((item) => item.value === range)?.days ?? 30;
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  start.setDate(start.getDate() - days + 1);
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59, 999);
  return data.filter((row) => row.date >= start && row.date <= end);
}

export function makeReportCsv(label, rows) {
  const revenue = rows.reduce((sum, row) => sum + row.revenue, 0);
  const orders = rows.reduce((sum, row) => sum + row.orders, 0);
  const customers = rows.reduce((sum, row) => sum + row.customers, 0);
  const lines = [
    ['Report range', label],
    ['Gross order value', exactCurrency.format(revenue)],
    ['Order count', orders],
    ['Average order value', exactCurrency.format(orders ? revenue / orders : 0)],
    ['Customer growth', customers],
    [],
    ['Date', 'Gross order value', 'Orders', 'Customers'],
    ...rows.map((row) => [
      row.date.toISOString().slice(0, 10),
      exactCurrency.format(row.revenue),
      row.orders,
      row.customers,
    ]),
  ];
  return serializeCsvRows(lines);
}
