import { SettingsField } from './SettingsField';
import { inputClassName } from './settingsStyles';

export function RegionalCurrencyBlock({ preferences, saving, onUpdatePreference }) {
  return (
    <div className="p-5 space-y-4">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
          Regional &amp; Currency
        </h3>
        <p className="text-sm text-slate-500 dark:text-zinc-400 mt-0.5">
          Control date formatting and currency display across dashboards.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField label="Date format">
          <select
            value={preferences.locale}
            disabled={saving}
            onChange={(e) =>
              void onUpdatePreference(
                { ...preferences, locale: e.target.value },
                'Date format preference saved.',
              )
            }
            className={inputClassName(false)}
          >
            <option value="en-IN">English (India) · DD MMM YYYY</option>
          </select>
        </SettingsField>
        <SettingsField label="Display currency">
          <select
            value={preferences.currency}
            disabled={saving}
            onChange={(e) =>
              void onUpdatePreference(
                { ...preferences, currency: e.target.value },
                'Currency display preference saved.',
              )
            }
            className={inputClassName(false)}
          >
            <option value="INR">INR · Indian Rupee</option>
          </select>
        </SettingsField>
      </div>
      <p className="text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
        Currency is displayed in Indian Rupees (INR) and preferences are synced to your Supabase
        user profile.
      </p>
    </div>
  );
}
