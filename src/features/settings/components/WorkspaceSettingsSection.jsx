import { BellRing, Globe2 } from 'lucide-react';
import { WorkspaceAppearanceBlock } from './WorkspaceAppearanceBlock';

const NOTIFICATION_OPTIONS = [
  { key: 'orders', title: 'Order activity', description: 'New and updated order activity.' },
  { key: 'products', title: 'Product inventory', description: 'Low-stock inventory alerts.' },
  { key: 'customers', title: 'Customer activity', description: 'New customer registrations.' },
];

export function WorkspaceSettingsSection({
  preferences,
  saving,
  onUpdatePreference,
  onToggleNotification,
}) {
  return (
    <section
      aria-labelledby="workspace-settings-title"
      className="grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start py-8"
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center h-6 w-6 rounded-md bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
            <Globe2 size={14} />
          </span>
          <h2
            id="workspace-settings-title"
            className="text-base font-semibold text-slate-900 dark:text-zinc-100"
          >
            Workspace &amp; Currency
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
          Configure interface theme, regional date formatting, currency display, and header
          notification feeds.
        </p>
      </div>

      <div className="max-w-xl w-full rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 shadow-2xs divide-y divide-slate-100 dark:divide-zinc-800/80">
        <WorkspaceAppearanceBlock
          preferences={preferences}
          saving={saving}
          onUpdatePreference={onUpdatePreference}
        />
        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <BellRing size={14} className="text-slate-400 dark:text-zinc-500" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Header Alerts
            </h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-zinc-800/80">
            {NOTIFICATION_OPTIONS.map((item) => {
              const enabled = Boolean(preferences.notifications[item.key]);
              return (
                <label
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-2.5 first:pt-1 last:pb-0 cursor-pointer"
                >
                  <span className="min-w-0">
                    <strong className="block text-sm font-medium text-slate-900 dark:text-zinc-100">
                      {item.title}
                    </strong>
                    <small className="block text-xs text-slate-500 dark:text-zinc-400">
                      {item.description}
                    </small>
                  </span>
                  <span className="relative inline-flex items-center shrink-0">
                    <input
                      type="checkbox"
                      role="switch"
                      checked={enabled}
                      disabled={saving}
                      onChange={() => onToggleNotification(item.key)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className="h-5 w-9 rounded-full bg-slate-200 dark:bg-zinc-700 peer-checked:bg-indigo-600 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500/40 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-xs after:transition-transform peer-checked:after:translate-x-4"
                    />
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
