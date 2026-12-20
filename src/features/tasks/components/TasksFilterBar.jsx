import { Search, X } from 'lucide-react';
import { PRIORITIES } from '../utils/taskConstants';

export function TasksFilterBar({
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  hasActiveFilter,
  onClearFilters,
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/80 md:flex-row md:items-center md:justify-between">
      <div className="relative max-w-md flex-1">
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400 dark:text-zinc-500"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks, SKU, or order tag…"
          aria-label="Search tasks"
          className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/70 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:text-zinc-500 dark:hover:text-zinc-200"
          >
            <X size={14} />
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-slate-500 dark:text-zinc-400">Priority:</span>
        <div
          role="group"
          aria-label="Filter by priority"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-zinc-800 dark:bg-zinc-950"
        >
          {['All', ...PRIORITIES].map((priority) => {
            const active = priorityFilter === priority;
            return (
              <button
                key={priority}
                type="button"
                aria-pressed={active}
                onClick={() => onPriorityChange(priority)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${active ? 'bg-white text-slate-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100' : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'}`}
              >
                {priority}
              </button>
            );
          })}
        </div>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
