export function TaskDeleteConfirm({ onCancel, onConfirm }) {
  return (
    <div className="mt-3 flex items-center justify-between gap-2 rounded-md border border-rose-200 bg-rose-50/90 px-2.5 py-1.5 dark:border-rose-500/30 dark:bg-rose-500/10">
      <span className="text-xs font-medium text-rose-700 dark:text-rose-300">Delete task?</span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onCancel}
          className="rounded px-2 py-0.5 text-xs font-medium text-slate-600 hover:bg-white dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded bg-rose-600 px-2 py-0.5 text-xs font-medium text-white hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-400"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
