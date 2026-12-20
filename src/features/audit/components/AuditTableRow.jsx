const ACTION_BADGE_CLASSES = {
  create:
    'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30',
  update:
    'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30',
  delete:
    'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30',
};

const ROLE_BADGE_CLASSES = {
  Admin: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
  Manager: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
  Viewer: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

function formatTimestamp(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleString(undefined, {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function DiffPill({ item }) {
  const hasFrom = item.from !== null && item.from !== undefined && item.from !== '';
  const hasTo = item.to !== null && item.to !== undefined && item.to !== '';
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700 tabular-nums dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
      <span className="font-medium text-slate-500 dark:text-slate-400">{item.field}:</span>
      {hasFrom && (
        <span className="line-through decoration-slate-400/80 opacity-75">{String(item.from)}</span>
      )}
      {hasFrom && hasTo && <span aria-hidden="true">→</span>}
      {hasTo ? (
        <span className="font-semibold text-slate-900 dark:text-white">{String(item.to)}</span>
      ) : (
        <span className="italic text-rose-600 dark:text-rose-400">removed</span>
      )}
    </span>
  );
}

export function AuditTableRow({ entry }) {
  return (
    <tr className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
      <td className="px-4 py-2.5 text-sm font-medium whitespace-nowrap text-slate-500 dark:text-slate-400">
        {formatTimestamp(entry.timestamp)}
      </td>
      <td className="px-4 py-2.5 text-center whitespace-nowrap">
        <span
          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${ROLE_BADGE_CLASSES[entry.actorRole] ?? ROLE_BADGE_CLASSES.Viewer}`}
        >
          {entry.actorRole}
        </span>
      </td>
      <td className="px-4 py-2.5 text-center whitespace-nowrap">
        <span
          className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset ${ACTION_BADGE_CLASSES[entry.action] ?? ''}`}
        >
          {entry.action}
        </span>
      </td>
      <td className="px-4 py-2.5 whitespace-nowrap">
        <div className="flex items-center gap-2">
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {entry.entityType}
          </span>
          <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {entry.entityLabel}
          </span>
        </div>
      </td>
      <td className="px-4 py-2.5">
        <div className="flex flex-wrap gap-1.5">
          {entry.diff.length ? (
            entry.diff.map((item, i) => <DiffPill key={`${item.field}-${i}`} item={item} />)
          ) : (
            <span className="text-xs text-slate-400">No field diff</span>
          )}
        </div>
      </td>
    </tr>
  );
}
