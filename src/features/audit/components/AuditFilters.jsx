import { RotateCcw, Search, X } from 'lucide-react';

export function AuditFilters({
  search,
  onSearchChange,
  actionFilter,
  onActionFilterChange,
  entityFilter,
  onEntityFilterChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onReset,
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search entity, role, or changed field…"
            aria-label="Search audit events"
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/70 pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:focus:bg-slate-800"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={actionFilter}
            onChange={(event) => onActionFilterChange(event.target.value)}
            aria-label="Filter by action"
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">All actions</option>
            <option value="create">Create</option>
            <option value="update">Update</option>
            <option value="delete">Delete</option>
          </select>

          <select
            value={entityFilter}
            onChange={(event) => onEntityFilterChange(event.target.value)}
            aria-label="Filter by entity"
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">All entities</option>
            <option value="product">Products</option>
            <option value="order">Orders</option>
            <option value="customer">Customers</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-slate-500 tabular-nums dark:text-slate-400">
        <span>
          Showing{' '}
          <strong className="font-semibold text-slate-700 dark:text-slate-200">
            {filteredCount}
          </strong>{' '}
          of{' '}
          <strong className="font-semibold text-slate-700 dark:text-slate-200">{totalCount}</strong>{' '}
          events
        </span>
        <span>Append-only trail · Max 200 entries</span>
      </div>
    </div>
  );
}
