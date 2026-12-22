import { ArrowRight } from 'lucide-react';
import { integerFormat } from '../../../shared/utils/formatters';
import { FulfillmentCancelledBanner } from './FulfillmentCancelledBanner';
import { FulfillmentStageRow } from './FulfillmentStageRow';

const STAGE_STYLES = {
  Pending: {
    bar: 'bg-amber-500 dark:bg-amber-400',
    dot: 'bg-amber-500',
    badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  },
  Processing: {
    bar: 'bg-indigo-500 dark:bg-indigo-400',
    dot: 'bg-indigo-500',
    badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  },
  Shipped: {
    bar: 'bg-sky-500 dark:bg-sky-400',
    dot: 'bg-sky-500',
    badge: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
  },
  Delivered: {
    bar: 'bg-emerald-500 dark:bg-emerald-400',
    dot: 'bg-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
};

export function FulfillmentFunnelCard({ funnel }) {
  const { total, stages, cancelled } = funnel;

  return (
    <section
      className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/70"
      aria-labelledby="fulfillment-funnel-title"
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2
              id="fulfillment-funnel-title"
              className="text-base font-semibold text-slate-900 dark:text-zinc-100"
            >
              Order fulfillment funnel
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-zinc-400">
              {integerFormat.format(total)} orders tracked across lifecycle stages
            </p>
          </div>
          <div className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-zinc-400">
            <span>Pending</span>
            <ArrowRight size={12} aria-hidden="true" />
            <span>Delivered</span>
          </div>
        </div>
        <div
          className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800"
          role="img"
          aria-label={`Order status distribution across ${total} orders`}
        >
          {stages.map(
            (s) =>
              s.percentage > 0 && (
                <div
                  key={s.status}
                  className={`${STAGE_STYLES[s.status].bar} transition-all duration-300`}
                  style={{ width: `${s.percentage}%` }}
                  title={`${s.status}: ${s.count} (${s.percentage.toFixed(1)}%)`}
                />
              ),
          )}
          {cancelled.percentage > 0 && (
            <div
              className="bg-rose-500 transition-all duration-300 dark:bg-rose-400"
              style={{ width: `${cancelled.percentage}%` }}
              title={`Cancelled: ${cancelled.count} (${cancelled.percentage.toFixed(1)}%)`}
            />
          )}
        </div>
        <div className="mt-5 space-y-3.5">
          {stages.map((s) => (
            <FulfillmentStageRow key={s.status} stage={s} styles={STAGE_STYLES[s.status]} />
          ))}
        </div>
      </div>
      <FulfillmentCancelledBanner cancelled={cancelled} />
    </section>
  );
}
