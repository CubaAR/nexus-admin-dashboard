import { X } from 'lucide-react';
import { KanbanSkeleton } from '../../components/ui/RouteSkeletons';
import { useDelayedFlag } from '../../shared/hooks/useDelayedFlag';
import { KanbanColumn } from './components/KanbanColumn';
import { TaskFormModal } from './components/TaskFormModal';
import { TasksToolbar } from './components/TasksToolbar';
import { useTasksBoard } from './hooks/useTasksBoard';
import { COLUMNS } from './utils/taskConstants';

export function TasksPage() {
  const board = useTasksBoard();
  const showSkeleton = useDelayedFlag(Boolean(board.loading) && !board.totalTasks);

  return (
    <section aria-labelledby="tasks-page-heading" className="space-y-5">
      <TasksToolbar
        totalTasks={board.totalTasks}
        highPriorityCount={board.highPriorityCount}
        searchQuery={board.searchQuery}
        onSearchChange={board.setSearchQuery}
        priorityFilter={board.priorityFilter}
        onPriorityChange={board.setPriorityFilter}
        hasActiveFilter={board.hasActiveFilter}
        onClearFilters={board.clearFilters}
        onResetBoard={board.resetBoard}
        onCreateTask={() => board.openCreateModal('backlog')}
      />

      {board.statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between rounded-lg border border-indigo-200 bg-indigo-50/80 px-3.5 py-2 text-xs font-medium text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200"
        >
          <span>{board.statusMessage}</span>
          <button
            type="button"
            onClick={() => board.setStatusMessage('')}
            aria-label="Dismiss notification"
            className="rounded p-0.5 hover:bg-indigo-100 dark:hover:bg-indigo-500/20"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {showSkeleton ? (
        <KanbanSkeleton />
      ) : board.loading && !board.totalTasks ? null : (
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-4">
          {COLUMNS.map((column, columnIndex) => (
            <KanbanColumn
              key={column.id}
              column={column}
              columnIndex={columnIndex}
              tasks={board.tasksByColumn[column.id]}
              totalCount={board.totalByColumn[column.id]}
              hasActiveFilter={board.hasActiveFilter}
              isDropTarget={board.dragOverColumn === column.id}
              draggedTaskId={board.draggedTaskId}
              confirmDeleteId={board.confirmDeleteId}
              onOpenCreate={board.openCreateModal}
              onDragOver={board.handleDragOver}
              onDragLeave={board.handleDragLeave}
              onDrop={board.handleDrop}
              onDragStart={board.handleDragStart}
              onDragEnd={board.handleDragEnd}
              onEditTask={board.openEditModal}
              onToggleConfirmDelete={board.setConfirmDeleteId}
              onDeleteTask={board.deleteTask}
              onStepTaskColumn={board.stepTaskColumn}
              onMoveTask={board.moveTask}
            />
          ))}
        </div>
      )}

      <TaskFormModal
        isOpen={board.modalOpen}
        editingTaskId={board.editingTaskId}
        formValues={board.formValues}
        formError={board.formError}
        onFieldChange={board.updateFormField}
        onSubmit={board.submitTaskForm}
        onDelete={board.deleteTask}
        onClose={board.closeModal}
      />
    </section>
  );
}
