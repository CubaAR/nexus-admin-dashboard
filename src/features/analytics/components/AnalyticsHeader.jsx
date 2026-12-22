import { CalendarDays, Download, Layers } from 'lucide-react';
import { DateRangeSelector } from '../../overview/components/DateRangeSelector';
import { formatDate, integerFormat } from '../../../shared/utils/formatters';

export function AnalyticsHeader({ onExport, catalogPulse }) {
  const today = new Date();
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-indigo-600 dark:text-indigo-400">
          <span>Your workspace</span>
          <span aria-hidden="true">•</span>
          <span>Business intelligence</span>
        </div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
          Live revenue efficiency, fulfillment funnel, customer lifetime leaderboard, and payment
          mix.
        </p>
        {catalogPulse && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-zinc-300">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-0.5 tabular-nums">
              <Layers size={12} className="text-indigo-500" aria-hidden="true" />
              {integerFormat.format(catalogPulse.activeSkus)} active SKUs
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-0.5">
              Top category: <strong className="font-medium">{catalogPulse.topCategory}</strong>
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 text-sm font-medium text-slate-600 dark:text-zinc-300">
          <CalendarDays size={15} className="text-slate-400 dark:text-zinc-500" />
          <span>{formatDate(today, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <DateRangeSelector label="Analytics date range" />
        <button
          type="button"
          onClick={onExport}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-4 text-sm font-medium text-white shadow-2xs transition-colors"
        >
          <Download size={15} />
          <span>Export report</span>
        </button>
      </div>
    </header>
  );
}
