import { exactCurrency, integerFormat } from '../../../shared/utils/formatters';

export function PaymentBreakdownList({ data }) {
  return (
    <ul className="space-y-2.5">
      {data.map((m) => (
        <li
          key={m.name}
          className="flex items-center justify-between gap-3 border-t border-slate-100 pt-2.5 text-sm first:border-t-0 first:pt-0 dark:border-zinc-800/80"
        >
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: m.color }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <div className="truncate font-medium text-slate-800 dark:text-zinc-200">{m.name}</div>
              <div className="text-xs tabular-nums text-slate-500 dark:text-zinc-400">
                {integerFormat.format(m.count)} order{m.count === 1 ? '' : 's'}
              </div>
            </div>
          </div>
          <div className="shrink-0 text-right tabular-nums">
            <div className="font-semibold text-slate-900 dark:text-zinc-100">
              {exactCurrency.format(m.amount)}
            </div>
            <div className="text-xs text-slate-500 dark:text-zinc-400">
              {m.percentage.toFixed(1)}%
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
