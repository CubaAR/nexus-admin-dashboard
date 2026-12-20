import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { integerFormat } from '../../../shared/utils/formatters';

export function ActionRequiredHeader({ totalAlerts }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-zinc-800/80">
      <div>
        <h2
          id="action-required-title"
          className="text-base font-semibold text-slate-900 dark:text-zinc-100"
        >
          Action required
        </h2>
        <p className="text-sm text-slate-500 dark:text-zinc-400">
          Live fulfillment queue and inventory threshold alerts
        </p>
      </div>
      {totalAlerts > 0 ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold tabular-nums text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
          <AlertTriangle size={13} aria-hidden="true" />
          {integerFormat.format(totalAlerts)} item{totalAlerts === 1 ? '' : 's'} need attention
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
          <CheckCircle2 size={13} aria-hidden="true" /> Operations clear
        </span>
      )}
    </div>
  );
}
