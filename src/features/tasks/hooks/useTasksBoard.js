import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAuthStore } from '../../../store/useAuthStore';
import {
  COLUMN_IDS,
  COLUMNS,
  EMPTY_TASK_FORM,
  PRIORITY_SET,
  cloneSeedTasks,
  countTasksByColumn,
  createTaskId,
  getTasksStorageKey,
  groupTasksByColumn,
  loadTasks,
  saveTasks,
} from '../utils/taskConstants';

export function useTasksBoard() {
  const userId = useAuthStore((s) => s.session?.user?.id ?? null);
  const storageKey = getTasksStorageKey(userId);

  const [tasks, setTasks] = useState(() => loadTasks(storageKey));
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_TASK_FORM);
  const [formError, setFormError] = useState('');

  const previousStorageKeyRef = useRef(storageKey);

  useEffect(() => {
    if (previousStorageKeyRef.current === storageKey) return;
    previousStorageKeyRef.current = storageKey;
    setTasks(loadTasks(storageKey));
    setDraggedTaskId(null);
    setDragOverColumn(null);
    setConfirmDeleteId(null);
    setModalOpen(false);
  }, [storageKey]);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(''), 3500);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const commitTasks = useCallback(
    (updater) => {
      setTasks((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        saveTasks(storageKey, next);
        return next;
      });
    },
    [storageKey],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilter = normalizedQuery.length > 0 || priorityFilter !== 'All';

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (priorityFilter !== 'All' && task.priority !== priorityFilter) return false;
      if (!normalizedQuery) return true;
      return `${task.title} ${task.description} ${task.tag}`
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [tasks, priorityFilter, normalizedQuery]);

  const tasksByColumn = useMemo(() => groupTasksByColumn(filteredTasks), [filteredTasks]);
  const totalByColumn = useMemo(() => countTasksByColumn(tasks), [tasks]);
  const highPriorityCount = useMemo(
    () => tasks.filter((task) => task.priority === 'High' && task.status !== 'done').length,
    [tasks],
  );

  const openCreateModal = useCallback((defaultStatus = 'backlog') => {
    setEditingTaskId(null);
    setFormValues({
      ...EMPTY_TASK_FORM,
      status: COLUMN_IDS.has(defaultStatus) ? defaultStatus : 'backlog',
    });
    setFormError('');
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((task) => {
    setEditingTaskId(task.id);
    setFormValues({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
      tag: task.tag || '',
    });
    setFormError('');
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setFormError('');
  }, []);

  const updateFormField = useCallback((field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'title') setFormError('');
  }, []);

  const submitTaskForm = useCallback(() => {
    const trimmedTitle = formValues.title.trim();
    if (!trimmedTitle) {
      setFormError('Task title is required.');
      return false;
    }

    const sanitizedTask = {
      title: trimmedTitle,
      description: formValues.description.trim(),
      status: COLUMN_IDS.has(formValues.status) ? formValues.status : 'backlog',
      priority: PRIORITY_SET.has(formValues.priority) ? formValues.priority : 'Medium',
      tag: formValues.tag.trim(),
    };

    if (editingTaskId) {
      commitTasks((prev) =>
        prev.map((task) => (task.id === editingTaskId ? { ...task, ...sanitizedTask } : task)),
      );
      setStatusMessage('Task updated.');
    } else {
      commitTasks((prev) => [{ id: createTaskId(), ...sanitizedTask }, ...prev]);
      setStatusMessage('Task added to board.');
    }
    closeModal();
    return true;
  }, [formValues, editingTaskId, commitTasks, closeModal]);

  const moveTask = useCallback(
    (taskId, targetStatus) => {
      if (!COLUMN_IDS.has(targetStatus)) return;
      commitTasks((prev) =>
        prev.map((task) => (task.id === taskId ? { ...task, status: targetStatus } : task)),
      );
    },
    [commitTasks],
  );

  const stepTaskColumn = useCallback(
    (task, direction) => {
      const nextIndex = COLUMNS.findIndex((col) => col.id === task.status) + direction;
      if (nextIndex >= 0 && nextIndex < COLUMNS.length) {
        moveTask(task.id, COLUMNS[nextIndex].id);
      }
    },
    [moveTask],
  );

  const deleteTask = useCallback(
    (taskId) => {
      commitTasks((prev) => prev.filter((task) => task.id !== taskId));
      setConfirmDeleteId(null);
      if (editingTaskId === taskId) closeModal();
      setStatusMessage('Task removed.');
    },
    [commitTasks, editingTaskId, closeModal],
  );

  const resetBoard = useCallback(() => {
    commitTasks(cloneSeedTasks());
    setSearchQuery('');
    setPriorityFilter('All');
    setConfirmDeleteId(null);
    setStatusMessage('Board reset to default operations tasks.');
  }, [commitTasks]);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setPriorityFilter('All');
  }, []);

  const handleDragStart = useCallback((event, taskId) => {
    setDraggedTaskId(taskId);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', taskId);
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggedTaskId(null);
    setDragOverColumn(null);
  }, []);

  const handleDragOver = useCallback(
    (event, columnId) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      if (dragOverColumn !== columnId) setDragOverColumn(columnId);
    },
    [dragOverColumn],
  );

  const handleDragLeave = useCallback(
    (event, columnId) => {
      if (!event.currentTarget.contains(event.relatedTarget) && dragOverColumn === columnId) {
        setDragOverColumn(null);
      }
    },
    [dragOverColumn],
  );

  const handleDrop = useCallback(
    (event, columnId) => {
      event.preventDefault();
      const droppedId = draggedTaskId || event.dataTransfer.getData('text/plain');
      setDraggedTaskId(null);
      setDragOverColumn(null);
      if (droppedId) moveTask(droppedId, columnId);
    },
    [draggedTaskId, moveTask],
  );

  return {
    totalTasks: tasks.length,
    highPriorityCount,
    searchQuery,
    setSearchQuery,
    priorityFilter,
    setPriorityFilter,
    hasActiveFilter,
    clearFilters,
    tasksByColumn,
    totalByColumn,
    draggedTaskId,
    dragOverColumn,
    confirmDeleteId,
    setConfirmDeleteId,
    statusMessage,
    setStatusMessage,
    modalOpen,
    editingTaskId,
    formValues,
    formError,
    openCreateModal,
    openEditModal,
    closeModal,
    updateFormField,
    submitTaskForm,
    moveTask,
    stepTaskColumn,
    deleteTask,
    resetBoard,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
}
