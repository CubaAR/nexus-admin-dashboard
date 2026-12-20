import { Trash2 } from 'lucide-react';

export function TaskModalFooter({
  editingTaskId,
  confirmDelete,
  onConfirmDeleteToggle,
  onDelete,
  onClose,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
      {editingTaskId ? (
        confirmDelete ? (
          <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 dark:border-rose-500/30 dark:bg-rose-500/15">
            <span className="text-xs font-medium text-rose-700 dark:text-rose-300">
              Confirm delete?
            </span>
            <button
              type="button"
              onClick={() => onConfirmDeleteToggle(false)}
              className="rounded px-2 py-0.5 text-xs font-medium text-slate-600 hover:bg-white dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              No
            </button>
            <button
              type="button"
              onClick={() => onDelete(editingTaskId)}
              className="rounded bg-rose-600 px-2 py-0.5 text-xs font-medium text-white hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-400"
            >
              Yes, delete
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onConfirmDeleteToggle(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 text-sm font-medium text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
          >
            <Trash2 size={14} />
            <span>Delete Task</span>
          </button>
        )
      ) : (
        <span />
      )}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onClose}
          className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="h-10 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
        >
          {editingTaskId ? 'Save Changes' : 'Create Task'}
        </button>
      </div>
    </div>
  );
}
