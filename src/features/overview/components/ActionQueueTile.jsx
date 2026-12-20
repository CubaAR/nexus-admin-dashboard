import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function ActionQueueTile({
  icon: Icon,
  toneClass,
  title,
  subtitle,
  count,
  footerLeft,
  linkTo,
  linkLabel,
}) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${toneClass}`}
            aria-hidden="true"
          >
            <Icon size={17} />
          </span>
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{title}</div>
            <div className="text-xs text-slate-500 dark:text-zinc-400">{subtitle}</div>
          </div>
        </div>
        <span className="text-xl font-semibold tabular-nums text-slate-900 dark:text-zinc-100">
          {count}
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="min-w-0 text-xs text-slate-500 dark:text-zinc-400">{footerLeft}</div>
        <Link
          to={linkTo}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          {linkLabel}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
