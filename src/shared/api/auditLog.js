import { isValidRole, readStoredRole } from '../auth/rolePermissions';

const AUDIT_LOG_STORAGE_KEY = 'nexus_audit_log_v1';
const MAX_AUDIT_ENTRIES = 200;
const VALID_ACTIONS = ['create', 'update', 'delete'];
const VALID_ENTITIES = ['product', 'order', 'customer'];

function createSeedEntries() {
  const now = Date.now();
  const minutesAgo = (mins) => new Date(now - mins * 60_000).toISOString();

  return [
    {
      id: 'audit-seed-01',
      timestamp: minutesAgo(14),
      actorRole: 'Admin',
      action: 'update',
      entityType: 'order',
      entityLabel: 'ORD-1048',
      diff: [{ field: 'status', from: 'Processing', to: 'Shipped' }],
    },
    {
      id: 'audit-seed-02',
      timestamp: minutesAgo(42),
      actorRole: 'Manager',
      action: 'update',
      entityType: 'product',
      entityLabel: 'Nexus Pro Mechanical Keyboard',
      diff: [
        { field: 'price', from: 139, to: 149 },
        { field: 'stock', from: 18, to: 42 },
      ],
    },
    {
      id: 'audit-seed-03',
      timestamp: minutesAgo(95),
      actorRole: 'Admin',
      action: 'delete',
      entityType: 'product',
      entityLabel: 'Legacy USB-A Adapter (SKU-104)',
      diff: [{ field: 'sku', from: 'SKU-104', to: null }],
    },
    {
      id: 'audit-seed-04',
      timestamp: minutesAgo(170),
      actorRole: 'Manager',
      action: 'create',
      entityType: 'product',
      entityLabel: '4K Studio Webcam',
      diff: [
        { field: 'sku', from: null, to: 'NX-CAM-402' },
        { field: 'price', from: null, to: 189 },
        { field: 'stock', from: null, to: 25 },
      ],
    },
    {
      id: 'audit-seed-05',
      timestamp: minutesAgo(280),
      actorRole: 'Admin',
      action: 'update',
      entityType: 'customer',
      entityLabel: 'Elena Vance',
      diff: [{ field: 'status', from: 'Pending', to: 'Active' }],
    },
    {
      id: 'audit-seed-06',
      timestamp: minutesAgo(410),
      actorRole: 'Manager',
      action: 'create',
      entityType: 'order',
      entityLabel: 'ORD-1047',
      diff: [
        { field: 'status', from: null, to: 'Pending' },
        { field: 'total', from: null, to: 328 },
      ],
    },
    {
      id: 'audit-seed-07',
      timestamp: minutesAgo(690),
      actorRole: 'Admin',
      action: 'update',
      entityType: 'order',
      entityLabel: 'ORD-1045',
      diff: [{ field: 'status', from: 'Shipped', to: 'Delivered' }],
    },
    {
      id: 'audit-seed-08',
      timestamp: minutesAgo(1120),
      actorRole: 'Manager',
      action: 'create',
      entityType: 'customer',
      entityLabel: 'Marcus Chen',
      diff: [
        { field: 'email', from: null, to: 'm.chen@acmecorp.io' },
        { field: 'status', from: null, to: 'Active' },
      ],
    },
  ];
}

function normalizeDiff(diff) {
  if (!Array.isArray(diff)) return [];
  return diff
    .filter((entry) => entry && typeof entry.field === 'string')
    .map((entry) => ({
      field: entry.field,
      from: entry.from ?? null,
      to: entry.to ?? null,
    }));
}

function isValidAuditEntry(entry) {
  return (
    entry &&
    typeof entry === 'object' &&
    typeof entry.id === 'string' &&
    typeof entry.timestamp === 'string' &&
    isValidRole(entry.actorRole) &&
    VALID_ACTIONS.includes(entry.action) &&
    VALID_ENTITIES.includes(entry.entityType) &&
    typeof entry.entityLabel === 'string'
  );
}

function writeStoredEntries(entries) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUDIT_LOG_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

function readStoredEntries() {
  if (typeof window === 'undefined') return createSeedEntries();
  try {
    const raw = window.localStorage.getItem(AUDIT_LOG_STORAGE_KEY);
    if (raw === null) {
      const seeded = createSeedEntries();
      writeStoredEntries(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const seeded = createSeedEntries();
      writeStoredEntries(seeded);
      return seeded;
    }
    const valid = parsed.filter(isValidAuditEntry).map((entry) => ({
      ...entry,
      diff: normalizeDiff(entry.diff),
    }));
    return valid.slice(0, MAX_AUDIT_ENTRIES);
  } catch {
    const seeded = createSeedEntries();
    writeStoredEntries(seeded);
    return seeded;
  }
}

let entriesSnapshot = readStoredEntries();
const listeners = new Set();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeAuditLog(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getAuditLogSnapshot() {
  return entriesSnapshot;
}

function createAuditId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `audit-${crypto.randomUUID()}`;
  }
  return `audit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function appendAuditEntry({
  action,
  entityType,
  entityLabel,
  diff = [],
  actorRole = readStoredRole(),
}) {
  if (!VALID_ACTIONS.includes(action) || !VALID_ENTITIES.includes(entityType)) return null;

  const entry = {
    id: createAuditId(),
    timestamp: new Date().toISOString(),
    actorRole: isValidRole(actorRole) ? actorRole : 'Admin',
    action,
    entityType,
    entityLabel: String(entityLabel || entityType),
    diff: normalizeDiff(diff),
  };

  entriesSnapshot = [entry, ...entriesSnapshot].slice(0, MAX_AUDIT_ENTRIES);
  writeStoredEntries(entriesSnapshot);
  emit();
  return entry;
}

export function buildFieldDiff(prev, next, fields) {
  if (!next || typeof next !== 'object') return [];
  const changes = [];
  for (const field of fields) {
    const fromVal = prev ? (prev[field] ?? null) : null;
    const toVal = next[field] ?? null;
    if (!prev) {
      if (toVal !== null && toVal !== '') {
        changes.push({ field, from: null, to: toVal });
      }
    } else if (fromVal !== toVal) {
      changes.push({ field, from: fromVal, to: toVal });
    }
  }
  return changes;
}
