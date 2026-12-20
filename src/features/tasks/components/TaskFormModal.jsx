import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { TaskFormFields } from './TaskFormFields';
import { TaskModalFooter } from './TaskModalFooter';

export function TaskFormModal({
  isOpen,
  editingTaskId,
  formValues,
  formError,
  onFieldChange,
  onSubmit,
  onDelete,
  onClose,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const titleInputRef = useRef(null);

  useEffect(() => {
    setConfirmDelete(false);
    if (!isOpen) return undefined;
    titleInputRef.current?.focus();
    const onKeyDown = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, editingTaskId, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[1px]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2
            id="task-modal-title"
            className="text-base font-semibold text-slate-900 dark:text-zinc-100"
          >
            {editingTaskId ? 'Edit Operations Task' : 'New Operations Task'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X size={16} />
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!onSubmit()) titleInputRef.current?.focus();
          }}
          className="space-y-4"
        >
          <TaskFormFields
            titleInputRef={titleInputRef}
            formValues={formValues}
            formError={formError}
            onFieldChange={onFieldChange}
          />
          <TaskModalFooter
            editingTaskId={editingTaskId}
            confirmDelete={confirmDelete}
            onConfirmDeleteToggle={setConfirmDelete}
            onDelete={onDelete}
            onClose={onClose}
          />
        </form>
      </div>
    </div>
  );
}
