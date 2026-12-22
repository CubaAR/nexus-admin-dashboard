import { RotateCcw, Save, UserRound } from 'lucide-react';
import { getInitials } from '../../../shared/utils/initials';
import { SettingsField } from './SettingsField';
import { inputClassName } from './settingsStyles';

export function ProfileSettingsSection({ profile, setProfile, errors, saving, onReset, onSave }) {
  return (
    <section
      aria-labelledby="profile-settings-title"
      className="grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start pb-8"
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center h-7 w-7 rounded-md bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
            <UserRound size={15} />
          </span>
          <h2
            id="profile-settings-title"
            className="text-base font-semibold text-slate-900 dark:text-zinc-100"
          >
            Profile
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
          Personal details and identity displayed across your workspace header and activity logs.
        </p>
      </div>
      <form
        onSubmit={(event) => void onSave(event)}
        noValidate
        className="max-w-xl w-full rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 shadow-2xs overflow-hidden"
      >
        <div className="p-5 space-y-5">
          <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100 dark:border-zinc-800/80">
            <span className="inline-flex items-center justify-center h-11 w-11 rounded-full bg-indigo-600 text-white text-sm font-semibold tracking-tight shrink-0">
              {getInitials(profile.displayName)}
            </span>
            <div className="min-w-0">
              <div className="text-base font-semibold text-slate-900 dark:text-zinc-100 truncate">
                {profile.displayName || 'Profile initials'}
              </div>
              <div className="text-sm text-slate-500 dark:text-zinc-400 truncate">
                {profile.role || 'Initials avatar fallback'}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SettingsField label="Display name" error={errors.displayName}>
              <input
                value={profile.displayName}
                onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
                autoComplete="name"
                className={inputClassName(Boolean(errors.displayName))}
              />
            </SettingsField>
            <SettingsField label="Email address" error={errors.email}>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                autoComplete="email"
                className={inputClassName(Boolean(errors.email))}
              />
            </SettingsField>
            <div className="sm:col-span-2">
              <SettingsField label="Role or job title" error={errors.role}>
                <input
                  value={profile.role}
                  onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                  className={inputClassName(Boolean(errors.role))}
                />
              </SettingsField>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2.5 px-5 py-3 bg-slate-50/80 dark:bg-zinc-900 border-t border-slate-200/80 dark:border-zinc-800">
          <button
            type="button"
            disabled={saving}
            onClick={() => void onReset()}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors"
          >
            <RotateCcw size={14} />
            Reset profile
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-slate-900 dark:bg-indigo-600 text-sm font-medium text-white hover:bg-slate-800 dark:hover:bg-indigo-500 disabled:opacity-50 transition-colors"
          >
            <Save size={14} />
            {saving ? 'Saving…' : 'Save profile'}
          </button>
        </div>
      </form>
    </section>
  );
}
