import { useState } from 'react';
import { SettingsSkeleton } from '../../components/ui/RouteSkeletons';
import { useDelayedFlag } from '../../shared/hooks/useDelayedFlag';
import { ProfileSettingsSection } from './components/ProfileSettingsSection';
import { SecuritySettingsSection } from './components/SecuritySettingsSection';
import { WorkspaceSettingsSection } from './components/WorkspaceSettingsSection';
import { useSettings } from './hooks/useSettings';

export function SettingsPage() {
  const s = useSettings();
  const [showSessionDetails, setShowSessionDetails] = useState(false);
  const showSkeleton = useDelayedFlag(s.loading);

  return (
    <div className="max-w-4xl space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-zinc-800/80">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400 dark:text-zinc-500">
            <span>Your Workspace</span>
            <span aria-hidden="true">·</span>
            <span>Preferences</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
            Settings
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400">
            Customize your profile, workspace preferences, and account security.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 self-start sm:self-auto px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          Supabase database
        </span>
      </header>
      {s.error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
        >
          <span>{s.error}</span>
          <button
            type="button"
            onClick={() => void s.reload()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-sm font-medium text-rose-700 hover:bg-rose-100/70 dark:border-rose-500/30 dark:bg-zinc-900 dark:text-rose-200 dark:hover:bg-rose-500/20 transition-colors"
          >
            Retry
          </button>
        </div>
      )}
      {showSkeleton ? (
        <SettingsSkeleton />
      ) : s.loading ? null : (
        <div className="divide-y divide-slate-200/80 dark:divide-zinc-800/80">
          <ProfileSettingsSection
            profile={s.profile}
            setProfile={s.setProfile}
            errors={s.errors}
            saving={s.saving}
            onReset={s.resetProfile}
            onSave={s.saveProfile}
          />
          <WorkspaceSettingsSection
            preferences={s.preferences}
            saving={s.saving}
            onUpdatePreference={s.updatePreference}
            onToggleNotification={s.toggleNotification}
          />
          <SecuritySettingsSection
            profile={s.profile}
            preferences={s.preferences}
            saving={s.saving}
            showSessionDetails={showSessionDetails}
            onToggleSessionDetails={() => setShowSessionDetails((prev) => !prev)}
            onReload={s.reload}
          />
        </div>
      )}
    </div>
  );
}
