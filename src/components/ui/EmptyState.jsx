import { isValidElement } from 'react';
import { AlertTriangle, Inbox, SearchX } from 'lucide-react';

const VARIANT_META = {
  'first-use': {
    Icon: Inbox,
    title: 'Nothing here yet',
    description: 'Items you create or sync will show up here.',
    box: 'border-slate-200 bg-slate-50/50 dark:border-zinc-800 dark:bg-zinc-900/30',
    badge:
      'border-slate-200 bg-white text-slate-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400',
  },
  filtered: {
    Icon: SearchX,
    title: 'No matching results',
    description: 'Try adjusting your search or clearing active filters.',
    box: 'border-slate-200 bg-slate-50/50 dark:border-zinc-800 dark:bg-zinc-900/30',
    badge:
      'border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-400',
  },
  error: {
    Icon: AlertTriangle,
    title: 'Something went wrong',
    description: 'We could not load this data. Please try again.',
    box: 'border-rose-200 bg-rose-50/40 dark:border-rose-900/50 dark:bg-rose-950/20',
    badge:
      'border-rose-200 bg-rose-100/70 text-rose-600 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-400',
  },
};

function renderIcon(icon, FallbackIcon) {
  if (isValidElement(icon)) return icon;
  const IconComp = typeof icon === 'function' ? icon : FallbackIcon;
  return <IconComp size={18} strokeWidth={1.75} />;
}

export function EmptyState({
  activeFilters = false,
  actionLabel,
  clearLabel = 'Clear filters',
  className = '',
  description,
  icon,
  onAction,
  onClearFilters,
  title,
  variant = 'first-use',
}) {
  const meta = VARIANT_META[variant] || VARIANT_META['first-use'];
  const showClear = Boolean(onClearFilters && (variant === 'filtered' || activeFilters));
  const resolvedActionLabel = actionLabel || (variant === 'error' ? 'Try again' : 'Get started');

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-10 text-center ${meta.box} ${className}`.trim()}
    >
      <div
        className={`mb-3 flex h-10 w-10 items-center justify-center rounded-full border ${meta.badge}`}
        aria-hidden="true"
      >
        {renderIcon(icon, meta.Icon)}
      </div>
      <strong className="text-base font-semibold text-slate-900 dark:text-zinc-100">
        {title || meta.title}
      </strong>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-zinc-400">
        {description || meta.description}
      </p>
      {(showClear || onAction) && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {showClear && (
            <button
              type="button"
              onClick={onClearFilters}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              {clearLabel}
            </button>
          )}
          {onAction && (
            <button
              type="button"
              onClick={onAction}
              className="h-9 rounded-lg bg-indigo-600 px-3.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
            >
              {resolvedActionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
