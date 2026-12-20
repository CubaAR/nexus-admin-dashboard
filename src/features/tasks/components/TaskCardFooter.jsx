import { ChevronLeft, ChevronRight } from 'lucide-react';
import { COLUMNS } from '../utils/taskConstants';

export function TaskCardFooter({ task, columnIndex, onStepColumn, onMoveColumn }) {
  return (
    <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-zinc-800/80">
      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={columnIndex === 0}
          onClick={() => onStepColumn(task, -1)}
          aria-label={`Move ${task.title} to previous column`}
          title="Move left"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <ChevronLeft size={14} />
        </button>
        <button
          type="button"
          disabled={columnIndex === COLUMNS.length - 1}
          onClick={() => onStepColumn(task, 1)}
          aria-label={`Move ${task.title} to next column`}
          title="Move right"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <ChevronRight size={14} />
        </button>
      </div>
      <select
        value={task.status}
        onChange={(e) => onMoveColumn(task.id, e.target.value)}
        aria-label={`Move ${task.title} to column`}
        className="h-7 rounded-md border border-slate-200 bg-slate-50 px-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
      >
        {COLUMNS.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
