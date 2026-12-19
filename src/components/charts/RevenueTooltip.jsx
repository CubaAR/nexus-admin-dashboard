import { currency } from '../../shared/utils/formatters';

export function RevenueTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg tabular-nums dark:border-zinc-800 dark:bg-zinc-900">
      <div className="font-semibold text-slate-900 dark:text-zinc-100">{label}</div>
      <div className="mt-1 flex items-center justify-between gap-4">
        <span className="text-slate-500 dark:text-zinc-400">Revenue</span>
        <span className="font-semibold text-slate-900 dark:text-zinc-100">
          {currency.format(Number(payload[0].value))}
        </span>
      </div>
    </div>
  );
}
