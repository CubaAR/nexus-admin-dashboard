import { currency, integerFormat } from '../../../shared/utils/formatters';

export function FulfillmentStageRow({ stage, styles }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`h-2 w-2 rounded-full shrink-0 ${styles.dot}`} />
          <span className="font-medium text-slate-700 dark:text-zinc-200">{stage.status}</span>
          <span className="text-slate-400 dark:text-zinc-500 tabular-nums">
            {currency.format(stage.amount)}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0 tabular-nums">
          <span className="font-semibold text-slate-900 dark:text-zinc-100">
            {integerFormat.format(stage.count)}
          </span>
          <span
            className={`inline-flex min-w-13 justify-center rounded-full px-2 py-0.5 text-xs font-semibold ${styles.badge}`}
          >
            {stage.percentage.toFixed(1)}%
          </span>
        </div>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800/90">
        <div
          className={`h-full rounded-full ${styles.bar} transition-all duration-300`}
          style={{ width: `${Math.min(100, stage.percentage)}%` }}
        />
      </div>
    </div>
  );
}
