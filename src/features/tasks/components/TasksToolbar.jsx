import { CheckSquare, Plus, RotateCcw } from 'lucide-react';
import { TasksFilterBar } from './TasksFilterBar';

export function TasksToolbar({
  totalTasks,
  highPriorityCount,
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  hasActiveFilter,
  onClearFilters,
  onResetBoard,
  onCreateTask,
}) {
  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
              <CheckSquare size={18} />
            </span>
            <h1
              id="tasks-page-heading"
              className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100"
            >
              Operations Kanban
            </h1>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              {totalTasks} {totalTasks === 1 ? 'task' : 'tasks'}
            </span>
            {highPriorityCount > 0 && (
              <span className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700 tabular-nums dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300">
                {highPriorityCount} open high priority
              </span>
            )}
          </div>
          <p className="text-sm text-slate-500 dark:text-zinc-400">
            Track warehouse restocks, order verification, carrier audits, and compliance handoffs.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onResetBoard}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <RotateCcw size={15} />
            <span>Reset Board</span>
          </button>
          <button
            type="button"
            onClick={onCreateTask}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-2xs transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <Plus size={16} />
            <span>New Task</span>
          </button>
        </div>
      </div>
      <TasksFilterBar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        priorityFilter={priorityFilter}
        onPriorityChange={onPriorityChange}
        hasActiveFilter={hasActiveFilter}
        onClearFilters={onClearFilters}
      />
    </>
  );
}
