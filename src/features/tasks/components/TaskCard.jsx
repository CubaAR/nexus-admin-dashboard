import { GripVertical, Pencil, Tag, Trash2 } from 'lucide-react';
import { PRIORITY_STYLES } from '../utils/taskConstants';
import { TaskCardFooter } from './TaskCardFooter';
import { TaskDeleteConfirm } from './TaskDeleteConfirm';

export function TaskCard({
  task,
  columnIndex,
  isDragging,
  isConfirmingDelete,
  onDragStart,
  onDragEnd,
  onEdit,
  onToggleConfirmDelete,
  onDelete,
  onStepColumn,
  onMoveColumn,
}) {
  return (
    <article
      draggable
      onDragStart={(event) => onDragStart(event, task.id)}
      onDragEnd={onDragEnd}
      className={`group rounded-lg border bg-white p-3.5 shadow-2xs transition-all border-slate-200/90 hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700 ${isDragging ? 'opacity-50 ring-2 ring-indigo-500/40' : ''}`}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            aria-hidden="true"
            title="Drag to move column"
            className="cursor-grab text-slate-300 group-hover:text-slate-400 dark:text-zinc-700 dark:group-hover:text-zinc-500"
          >
            <GripVertical size={14} />
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}
          >
            {task.priority}
          </span>
          {task.tag && (
            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-xs font-medium text-slate-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <Tag size={11} aria-hidden="true" />
              {task.tag}
            </span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <Pencil size={13} />
          </button>
          <button
            type="button"
            onClick={() => onToggleConfirmDelete(isConfirmingDelete ? null : task.id)}
            aria-label={`Delete ${task.title}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-zinc-500 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
      <h3 className="text-sm font-semibold leading-snug text-slate-900 dark:text-zinc-100">
        {task.title}
      </h3>
      {task.description && (
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
          {task.description}
        </p>
      )}
      {isConfirmingDelete && (
        <TaskDeleteConfirm
          onCancel={() => onToggleConfirmDelete(null)}
          onConfirm={() => onDelete(task.id)}
        />
      )}
      <TaskCardFooter
        task={task}
        columnIndex={columnIndex}
        onStepColumn={onStepColumn}
        onMoveColumn={onMoveColumn}
      />
    </article>
  );
}
