import { BadgeDollarSign, ShoppingCart, UsersRound, WalletCards } from 'lucide-react';
import { CategorySalesChart } from '../../../components/charts/CategorySalesChart';
import { RevenueChart } from '../../../components/charts/RevenueChart';
import { StatCard } from '../../../components/charts/StatCard';
import { currency, exactCurrency, integerFormat } from '../../../shared/utils/formatters';
import { percentageChange } from '../../../shared/utils/metrics';
import { OrdersTrendChart } from '../../analytics/components/OrdersTrendChart';
import { PaymentMethodChart } from '../../analytics/components/PaymentMethodChart';
import { PeriodComparison } from '../../analytics/components/PeriodComparison';
import { ReportsDailyTable } from './ReportsDailyTable';

export function ReportsContent({
  metrics,
  categories,
  payments,
  selectedRows,
  reportType,
  rangeLabel,
}) {
  const aov = metrics.current.orders ? metrics.current.revenue / metrics.current.orders : 0;
  const prevAov = metrics.previous.orders ? metrics.previous.revenue / metrics.previous.orders : 0;
  const stats = [
    {
      title: 'Gross order value',
      value: currency.format(metrics.current.revenue),
      change: percentageChange(metrics.current.revenue, metrics.previous.revenue),
      icon: BadgeDollarSign,
      trend: metrics.revenueTrend,
    },
    {
      title: 'Order count',
      value: integerFormat.format(metrics.current.orders),
      change: percentageChange(metrics.current.orders, metrics.previous.orders),
      icon: ShoppingCart,
      trend: metrics.ordersTrend,
    },
    {
      title: 'Average order value',
      value: exactCurrency.format(aov),
      change: percentageChange(aov, prevAov),
      icon: WalletCards,
      trend: metrics.ordersTrend,
    },
    {
      title: 'Customer growth',
      value: integerFormat.format(metrics.current.customers),
      change: percentageChange(metrics.current.customers, metrics.previous.customers),
      icon: UsersRound,
      trend: metrics.customersTrend,
    },
  ];

  return (
    <>
      <section className="stat-grid" aria-label="Report summaries">
        {stats.map((stat) => (
          <StatCard key={stat.title} subtitle={rangeLabel} {...stat} />
        ))}
      </section>
      <section className="reports-chart-grid" aria-label="Selected period trends">
        <RevenueChart
          data={metrics.revenueSeries}
          description={`Gross order value in ${rangeLabel.toLowerCase()}`}
        />
        <OrdersTrendChart data={metrics.ordersSeries} />
      </section>
      <section className="reports-chart-grid reports-breakdown-grid">
        <CategorySalesChart data={categories} title="Category performance" />
        <PaymentMethodChart data={payments} />
      </section>
      <div className="reports-comparison">
        <PeriodComparison metrics={metrics} />
      </div>
      <ReportsDailyTable
        selectedRows={selectedRows}
        reportType={reportType}
        rangeLabel={rangeLabel}
      />
      <p className="report-footnote">
        Metrics, category splits, and payment breakdowns are calculated live from your workspace
        Orders records.
      </p>
    </>
  );
}
