export const COLUMNS = [
  {
    id: 'backlog',
    label: 'Backlog',
    dotClass: 'bg-slate-400 dark:bg-zinc-500',
    countClass: 'bg-slate-200/80 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
  },
  {
    id: 'in_progress',
    label: 'In Progress',
    dotClass: 'bg-indigo-500',
    countClass: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
  },
  {
    id: 'review',
    label: 'Review',
    dotClass: 'bg-amber-500',
    countClass: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  },
  {
    id: 'done',
    label: 'Done',
    dotClass: 'bg-emerald-500',
    countClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  },
];

export const COLUMN_IDS = new Set(COLUMNS.map((col) => col.id));

export const PRIORITIES = ['High', 'Medium', 'Low'];
export const PRIORITY_SET = new Set(PRIORITIES);

export const PRIORITY_STYLES = {
  High: 'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
  Medium:
    'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
};

export const EMPTY_TASK_FORM = {
  title: '',
  description: '',
  status: 'backlog',
  priority: 'Medium',
  tag: '',
};

export const SEED_TASKS = [
  {
    id: 'task-restock-skus',
    title: 'Restock low-stock SKUs across primary warehouse',
    description:
      'Issue replenishment POs for wireless audio and desk accessories currently below the 10-unit safety threshold.',
    status: 'backlog',
    priority: 'High',
    tag: 'SKU-4082',
  },
  {
    id: 'task-verify-orders',
    title: 'Verify high-value pending orders before dispatch',
    description:
      'Complete AVS and manual fraud review on flagged B2B and express orders awaiting fulfillment sign-off.',
    status: 'backlog',
    priority: 'High',
    tag: 'ORD-9421',
  },
  {
    id: 'task-carrier-sla',
    title: 'Run monthly carrier SLA audit across express lanes',
    description:
      'Compare promised vs. actual transit times across tier-1 corridors and escalate hubs exceeding 48h delay.',
    status: 'in_progress',
    priority: 'Medium',
    tag: 'OPS-SLA',
  },
  {
    id: 'task-cod-reconcile',
    title: 'Reconcile weekly COD remittance manifest',
    description:
      'Match courier settlement statements against delivered order totals and flag short-paid airway bills.',
    status: 'in_progress',
    priority: 'Low',
    tag: 'ORD-9388',
  },
  {
    id: 'task-monthly-gst',
    title: 'Prepare monthly GST export & HSN summary',
    description:
      'Validate B2C/B2B invoice splits, credit notes, and state tax breakups ahead of finance sign-off.',
    status: 'review',
    priority: 'High',
    tag: 'GST-2026-11',
  },
  {
    id: 'task-packaging-weights',
    title: 'Sync volumetric weight tiers for bundle SKUs',
    description:
      'Updated shipping dimension rules in catalog settings to prevent carrier dimensional surcharges.',
    status: 'done',
    priority: 'Low',
    tag: 'SKU-2190',
  },
];

export function cloneSeedTasks() {
  return SEED_TASKS.map((task) => ({ ...task }));
}

export function getTasksStorageKey(userId) {
  return `nexus.tasks.board.${userId || 'anonymous'}`;
}

export function isValidTask(item) {
  return (
    Boolean(item) &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    item.id.trim().length > 0 &&
    typeof item.title === 'string' &&
    item.title.trim().length > 0 &&
    COLUMN_IDS.has(item.status) &&
    PRIORITY_SET.has(item.priority)
  );
}

export function loadTasks(storageKey) {
  if (typeof window === 'undefined') return cloneSeedTasks();
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return cloneSeedTasks();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return cloneSeedTasks();
    return parsed.filter(isValidTask).map((item) => ({
      id: item.id,
      title: item.title.trim(),
      description: typeof item.description === 'string' ? item.description : '',
      status: item.status,
      priority: item.priority,
      tag: typeof item.tag === 'string' ? item.tag.trim() : '',
    }));
  } catch {
    return cloneSeedTasks();
  }
}

export function saveTasks(storageKey, tasks) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function createTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `task-${crypto.randomUUID()}`;
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function groupTasksByColumn(tasks) {
  const grouped = { backlog: [], in_progress: [], review: [], done: [] };
  for (const task of tasks) {
    if (grouped[task.status]) grouped[task.status].push(task);
  }
  return grouped;
}

export function countTasksByColumn(tasks) {
  const counts = { backlog: 0, in_progress: 0, review: 0, done: 0 };
  for (const task of tasks) {
    if (counts[task.status] !== undefined) counts[task.status] += 1;
  }
  return counts;
}
