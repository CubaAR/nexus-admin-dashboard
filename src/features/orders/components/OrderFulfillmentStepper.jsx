import { ArrowRight, Ban, Check, Loader2 } from 'lucide-react';
import { Can } from '../../../components/ui/Can';

const STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];
const NEXT_STATUS = { Pending: 'Processing', Processing: 'Shipped', Shipped: 'Delivered' };

export function OrderFulfillmentStepper({ status, updating, onAdvance }) {
  const isCancelled = status === 'Cancelled';
  const activeIndex = STEPS.indexOf(status);
  const nextStatus = isCancelled ? null : (NEXT_STATUS[status] ?? null);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Fulfillment progress
        </span>
        {isCancelled && (
          <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
            <Ban size={12} /> Cancelled
          </span>
        )}
      </div>
      <ol className="grid grid-cols-4 gap-2" aria-label="Order fulfillment stages">
        {STEPS.map((step, index) => {
          const completed = !isCancelled && activeIndex > index;
          const current = !isCancelled && activeIndex === index;
          return (
            <li key={step} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${completed ? 'bg-emerald-600 text-white' : current ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-950' : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'}`}
                >
                  {completed ? <Check size={13} /> : index + 1}
                </span>
                {index < STEPS.length - 1 && (
                  <span
                    className={`h-0.5 flex-1 rounded-full ${completed ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                  />
                )}
              </div>
              <span
                className={`text-xs font-medium ${current ? 'font-semibold text-indigo-700 dark:text-indigo-300' : completed ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}
              >
                {step}
              </span>
            </li>
          );
        })}
      </ol>
      {!isCancelled && status !== 'Delivered' && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-700/80">
          {nextStatus && (
            <Can perform="write">
              <button
                type="button"
                disabled={updating}
                onClick={() => onAdvance(nextStatus)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updating ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <ArrowRight size={14} />
                )}
                Mark {nextStatus}
              </button>
            </Can>
          )}
          <Can perform="write">
            <button
              type="button"
              disabled={updating}
              onClick={() => onAdvance('Cancelled')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-rose-900 dark:bg-slate-900 dark:text-rose-400 dark:hover:bg-rose-950/40"
            >
              <Ban size={14} /> Cancel order
            </button>
          </Can>
        </div>
      )}
    </div>
  );
}
