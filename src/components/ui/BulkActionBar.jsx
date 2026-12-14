import { X } from 'lucide-react';

export function BulkActionBar({ count, onClear, label = 'selected', children }) {
  if (!count) return null;

  return (
    <div
      role="region"
      aria-label="Bulk actions"
      className="sticky bottom-4 z-40 mx-auto mt-4 flex w-fit max-w-full flex-wrap items-center gap-2.5 rounded-full border border-slate-700/80 bg-slate-900/95 px-4 py-2 text-xs font-medium text-white shadow-2xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-800/95 print:hidden"
    >
      <span className="px-1 font-semibold tabular-nums text-slate-100">
        {count} {label}
      </span>
      <span className="h-4 w-px bg-slate-700" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-1.5">{children}</div>
      <span className="h-4 w-px bg-slate-700" aria-hidden="true" />
      <button
        type="button"
        onClick={onClear}
        aria-label="Clear selection"
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white dark:hover:bg-slate-700"
      >
        <X size={13} />
        Clear
      </button>
    </div>
  );
}
