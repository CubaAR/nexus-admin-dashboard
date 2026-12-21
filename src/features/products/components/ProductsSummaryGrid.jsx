import { Archive, Package } from 'lucide-react';
import { MetricSummary } from '../../../components/data-display/MetricSummary';
import { LOW_STOCK_THRESHOLD } from '../../../shared/constants/management';
import { currency, integerFormat } from '../../../shared/utils/formatters';

export function ProductsSummaryGrid({ summary }) {
  return (
    <div className="orders-summary-grid product-summary-grid">
      <MetricSummary
        label="Total products"
        value={integerFormat.format(summary.total)}
        icon={<Package size={16} />}
      />
      <MetricSummary
        label="Active products"
        value={integerFormat.format(summary.active)}
        icon={<Archive size={16} />}
        tone="completed-tone"
      />
      <MetricSummary
        label={`Low stock (≤ ${LOW_STOCK_THRESHOLD})`}
        value={integerFormat.format(summary.lowStock)}
        icon={<Package size={16} />}
        tone="pending-tone"
      />
      <MetricSummary
        label="Inventory value"
        value={currency.format(summary.inventoryValue)}
        icon={<Package size={16} />}
        tone="value-tone"
      />
    </div>
  );
}
