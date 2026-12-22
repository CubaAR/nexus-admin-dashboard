import { KeyRound, RefreshCw, ShieldCheck } from 'lucide-react';
import { SecuritySessionPanel } from './SecuritySessionPanel';

export function SecuritySettingsSection({
  profile,
  preferences,
  saving,
  showSessionDetails,
  onToggleSessionDetails,
  onReload,
}) {
  return (
    <section
      aria-labelledby="security-settings-title"
      className="grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start pt-8"
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center h-7 w-7 rounded-md bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
            <ShieldCheck size={15} />
          </span>
          <h2
            id="security-settings-title"
            className="text-base font-semibold text-slate-900 dark:text-zinc-100"
          >
            Security
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
          Authentication provider status, database isolation, and active workspace session controls.
        </p>
      </div>
      <div className="max-w-xl w-full rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 shadow-2xs overflow-hidden">
        <div className="p-5 divide-y divide-slate-100 dark:divide-zinc-800/80">
          <div className="flex items-center justify-between gap-3 pb-3.5">
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 shrink-0">
                <KeyRound size={16} />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Supabase Authentication
                </div>
                <div className="text-sm text-slate-500 dark:text-zinc-400 truncate">
                  {profile.email || 'Authenticated workspace account'}
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-500/20 shrink-0">
              Active
            </span>
          </div>
          <div className="py-3.5 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-slate-900 dark:text-zinc-100">
                Row-Level Security (RLS)
              </div>
              <div className="text-sm text-slate-500 dark:text-zinc-400">
                Workspace records are scoped to your authenticated user ID.
              </div>
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-zinc-300 shrink-0">
              Enforced
            </span>
          </div>
          <SecuritySessionPanel
            preferences={preferences}
            open={showSessionDetails}
            onToggle={onToggleSessionDetails}
          />
        </div>
        <div className="flex items-center justify-between gap-3 px-5 py-3 bg-slate-50/80 dark:bg-zinc-900 border-t border-slate-200/80 dark:border-zinc-800">
          <span className="text-sm text-slate-500 dark:text-zinc-400">
            Sync latest settings from Supabase
          </span>
          <button
            type="button"
            disabled={saving}
            onClick={() => void onReload()}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors"
          >
            <RefreshCw size={14} /> Refresh settings
          </button>
        </div>
      </div>
    </section>
  );
}
