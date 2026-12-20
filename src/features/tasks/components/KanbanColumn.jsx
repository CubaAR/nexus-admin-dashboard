import { Plus } from 'lucide-react';
import { TaskCard } from './TaskCard';

export function KanbanColumn({
  column,
  columnIndex,
  tasks,
  totalCount,
  hasActiveFilter,
  isDropTarget,
  draggedTaskId,
  confirmDeleteId,
  onOpenCreate,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragStart,
  onDragEnd,
  onEditTask,
  onToggleConfirmDelete,
  onDeleteTask,
  onStepTaskColumn,
  onMoveTask,
}) {
  const countBadgeTitle = hasActiveFilter
    ? `${tasks.length} matching of ${totalCount} total`
    : `${totalCount} tasks`;
  const countLabel =
    hasActiveFilter && tasks.length !== totalCount ? `${tasks.length}/${totalCount}` : tasks.length;

  return (
    <section
      aria-labelledby={`column-heading-${column.id}`}
      onDragOver={(event) => onDragOver(event, column.id)}
      onDragLeave={(event) => onDragLeave(event, column.id)}
      onDrop={(event) => onDrop(event, column.id)}
      className={`flex min-h-[260px] flex-col rounded-xl border p-3 transition-colors ${isDropTarget ? 'border-indigo-400 bg-indigo-50/50 ring-2 ring-indigo-500/30 dark:border-indigo-500 dark:bg-indigo-950/20' : 'border-slate-200/80 bg-slate-100/70 dark:border-zinc-800/90 dark:bg-zinc-900/60'}`}
    >
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${column.dotClass}`}
          />
          <h2
            id={`column-heading-${column.id}`}
            className="truncate text-base font-semibold text-slate-800 dark:text-zinc-100"
          >
            {column.label}
          </h2>
          <span
            title={countBadgeTitle}
            className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-semibold tabular-nums ${column.countClass}`}
          >
            {countLabel}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onOpenCreate(column.id)}
          aria-label={`Add task to ${column.label}`}
          title={`Add task to ${column.label}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-white hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
        >
          <Plus size={16} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2.5">
        {tasks.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300/80 px-4 py-8 text-center dark:border-zinc-800">
            <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">
              {hasActiveFilter ? 'No matching tasks' : `Drop tasks here or add to ${column.label}`}
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              columnIndex={columnIndex}
              isDragging={draggedTaskId === task.id}
              isConfirmingDelete={confirmDeleteId === task.id}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onEdit={onEditTask}
              onToggleConfirmDelete={onToggleConfirmDelete}
              onDelete={onDeleteTask}
              onStepColumn={onStepTaskColumn}
              onMoveColumn={onMoveTask}
            />
          ))
        )}
      </div>
    </section>
  );
}
