import { AlertTriangle } from 'lucide-react';
import { currency, integerFormat } from '../../../shared/utils/formatters';

export function FulfillmentCancelledBanner({ cancelled }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-rose-200/80 bg-rose-50/70 px-3.5 py-2.5 dark:border-rose-900/60 dark:bg-rose-950/30">
      <div className="flex min-w-0 items-center gap-2">
        <AlertTriangle
          size={15}
          className="shrink-0 text-rose-600 dark:text-rose-400"
          aria-hidden="true"
        />
        <div className="min-w-0">
          <div className="text-sm font-semibold text-rose-900 dark:text-rose-200">
            Cancelled rate
          </div>
          <div className="truncate text-xs tabular-nums text-rose-700/90 dark:text-rose-300/80">
            {integerFormat.format(cancelled.count)} orders · {currency.format(cancelled.amount)}{' '}
            excluded
          </div>
        </div>
      </div>
      <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-rose-700 dark:bg-rose-900/50 dark:text-rose-200">
        {cancelled.percentage.toFixed(1)}%
      </span>
    </div>
  );
}
