import { BadgeDollarSign, CheckCircle2, ShoppingBag, Timer } from 'lucide-react';
import { exactCurrency, integerFormat } from '../../../shared/utils/formatters';
import { MetricSummary } from '../../../components/data-display/MetricSummary';
const summaryCards = [
  { key: 'totalOrders', label: 'Total orders', icon: ShoppingBag, tone: 'orders-tone' },
  { key: 'pendingOrders', label: 'Pending orders', icon: Timer, tone: 'pending-tone' },
  { key: 'completedOrders', label: 'Completed orders', icon: CheckCircle2, tone: 'completed-tone' },
  { key: 'totalValue', label: 'Total order value', icon: BadgeDollarSign, tone: 'value-tone' },
];
export function OrdersSummary({ values }) {
  return (
    <section className="orders-summary-grid" aria-label="Order summary">
      {summaryCards.map(({ key, label, icon: Icon, tone }) => {
        const value =
          key === 'totalValue'
            ? exactCurrency.format(values[key])
            : integerFormat.format(values[key]);
        return (
          <MetricSummary
            key={key}
            label={label}
            value={value}
            tone={tone}
            ariaLabel={`${label}: ${value}`}
            icon={<Icon size={17} strokeWidth={1.8} />}
          />
        );
      })}
    </section>
  );
}
