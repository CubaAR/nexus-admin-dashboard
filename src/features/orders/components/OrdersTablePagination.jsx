export function OrdersTablePagination({ total, page, pageSize, pageCount, onPageChange }) {
  const start = page * pageSize + 1;
  const end = Math.min((page + 1) * pageSize, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-sm text-slate-500 dark:border-zinc-800 dark:text-zinc-400">
      <span className="tabular-nums">
        Showing{' '}
        <strong className="font-semibold text-slate-800 dark:text-zinc-200">
          {start}–{end}
        </strong>{' '}
        of <strong className="font-semibold text-slate-800 dark:text-zinc-200">{total}</strong>{' '}
        orders
      </span>
      <span className="hidden md:flex items-center gap-1.5 text-xs text-slate-400 dark:text-zinc-500">
        J K navigate · ⏎ open · X select
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous orders page"
          disabled={page === 0}
          onClick={() => onPageChange(Math.max(0, page - 1))}
          className="h-8 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Previous
        </button>
        <button
          type="button"
          aria-label="Next orders page"
          disabled={page + 1 >= pageCount}
          onClick={() => onPageChange(Math.min(pageCount - 1, page + 1))}
          className="h-8 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Next
        </button>
      </div>
    </div>
  );
}
