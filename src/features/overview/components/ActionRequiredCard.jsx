import { Clock, Package } from 'lucide-react';
import { LOW_STOCK_THRESHOLD } from '../../../shared/constants/management';
import { exactCurrency, integerFormat } from '../../../shared/utils/formatters';
import { ActionQueueTile } from './ActionQueueTile';
import { ActionRequiredHeader } from './ActionRequiredHeader';

function LowStockChips({ items }) {
  if (!items.length) return 'Inventory levels healthy';
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {items.map((p) => (
        <span
          key={p.dbId || p.id}
          title={`${p.name} (${p.sku}): ${p.stock} remaining`}
          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium tabular-nums ${p.stock === 0 ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' : 'bg-amber-100/80 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'}`}
        >
          <span className="font-mono">{p.sku}</span> · {p.stock}
        </span>
      ))}
    </div>
  );
}

export function ActionRequiredCard({ actionRequired }) {
  const {
    pendingOrdersCount,
    pendingOrdersValue,
    lowStockProducts,
    lowStockCount,
    outOfStockCount,
  } = actionRequired;
  const totalAlerts = pendingOrdersCount + lowStockCount;
  const pendingTone =
    pendingOrdersCount > 0
      ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
      : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300';
  const stockTone =
    lowStockCount > 0
      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
      : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300';

  return (
    <section
      className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/70"
      aria-labelledby="action-required-title"
    >
      <ActionRequiredHeader totalAlerts={totalAlerts} />
      <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
        <ActionQueueTile
          icon={Clock}
          toneClass={pendingTone}
          title="Pending orders"
          subtitle={
            pendingOrdersCount > 0
              ? `${exactCurrency.format(pendingOrdersValue)} awaiting fulfillment`
              : 'No orders awaiting processing'
          }
          count={integerFormat.format(pendingOrdersCount)}
          footerLeft={
            pendingOrdersCount > 0 ? 'Ready to move to Processing' : 'Queue is up to date'
          }
          linkTo="/orders?orderStatus=Pending"
          linkLabel="Review queue"
        />
        <ActionQueueTile
          icon={Package}
          toneClass={stockTone}
          title="Low stock SKU alerts"
          subtitle={
            lowStockCount > 0
              ? `Threshold ≤ ${LOW_STOCK_THRESHOLD} units${outOfStockCount > 0 ? ` · ${outOfStockCount} out of stock` : ''}`
              : `All active SKUs above ${LOW_STOCK_THRESHOLD} units`
          }
          count={integerFormat.format(lowStockCount)}
          footerLeft={<LowStockChips items={lowStockProducts.slice(0, 3)} />}
          linkTo="/products?low=1"
          linkLabel="View SKUs"
        />
      </div>
    </section>
  );
}
