import { exactCurrency, integerFormat } from '../../../shared/utils/formatters';

export function RevenueAovTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg tabular-nums dark:border-zinc-800 dark:bg-zinc-900">
      <div className="font-semibold text-slate-900 dark:text-zinc-100">{label}</div>
      <div className="mt-1.5 space-y-1">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            Net revenue
          </span>
          <span className="font-semibold text-slate-900 dark:text-zinc-100">
            {exactCurrency.format(point.netRevenue)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Average order value
          </span>
          <span className="font-semibold text-slate-900 dark:text-zinc-100">
            {exactCurrency.format(point.aov)}
          </span>
        </div>
        <div className="border-t border-slate-100 pt-1 text-xs text-slate-500 dark:border-zinc-800 dark:text-zinc-400">
          {integerFormat.format(point.orders)} active order{point.orders === 1 ? '' : 's'}
        </div>
      </div>
    </div>
  );
}
