import { BadgeDollarSign, ShoppingCart, UsersRound, WalletCards } from 'lucide-react';
import { StatCard } from '../../../components/charts/StatCard';
import { currency, exactCurrency, integerFormat } from '../../../shared/utils/formatters';
import { percentageChange } from '../../../shared/utils/metrics';

export function OverviewKpiGrid({ metrics }) {
  const { current, previous } = metrics;
  const kpis = [
    [
      'Gross order value',
      currency.format(current.revenue),
      current.revenue,
      previous.revenue,
      BadgeDollarSign,
      metrics.revenueTrend,
    ],
    [
      'Total orders',
      integerFormat.format(current.orders),
      current.orders,
      previous.orders,
      ShoppingCart,
      metrics.ordersTrend,
    ],
    [
      'Active customers',
      integerFormat.format(current.customers),
      current.customers,
      previous.customers,
      UsersRound,
      metrics.customersTrend,
    ],
    [
      'Average order value',
      exactCurrency.format(current.aov),
      current.aov,
      previous.aov,
      WalletCards,
      metrics.aovTrend,
    ],
  ];

  return (
    <section
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      aria-label="Key performance indicators"
    >
      {kpis.map(([title, value, curr, prev, icon, trend]) => (
        <StatCard
          key={title}
          className="p-5!"
          title={title}
          value={value}
          change={percentageChange(curr, prev)}
          icon={icon}
          trend={trend}
          subtitle="vs. previous period"
        />
      ))}
    </section>
  );
}
