import { Check, Moon, Sun } from 'lucide-react';
import { RegionalCurrencyBlock } from './RegionalCurrencyBlock';

const THEME_OPTIONS = [
  {
    value: 'light',
    label: 'Light',
    hint: 'Bright workspace',
    icon: Sun,
    message: 'Light theme enabled.',
  },
  {
    value: 'dark',
    label: 'Dark',
    hint: 'Low-light workspace',
    icon: Moon,
    message: 'Dark theme enabled.',
  },
];

export function WorkspaceAppearanceBlock({ preferences, saving, onUpdatePreference }) {
  return (
    <>
      <div className="p-5 space-y-3">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            Appearance
          </h3>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-0.5">
            Choose a theme for the entire dashboard.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {THEME_OPTIONS.map((option) => {
            const Icon = option.icon;
            const selected = preferences.theme === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                disabled={saving}
                onClick={() =>
                  void onUpdatePreference({ ...preferences, theme: option.value }, option.message)
                }
                className={[
                  'flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-all disabled:opacity-50',
                  selected
                    ? 'border-indigo-500 bg-indigo-50/60 text-slate-900 dark:border-indigo-500/70 dark:bg-indigo-500/10 dark:text-zinc-100 ring-1 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-700',
                ].join(' ')}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    size={16}
                    className={
                      selected
                        ? 'text-indigo-600 dark:text-indigo-400 shrink-0'
                        : 'text-slate-400 dark:text-zinc-500 shrink-0'
                    }
                  />
                  <span className="min-w-0">
                    <strong className="block text-sm font-semibold">{option.label}</strong>
                    <small className="block text-xs text-slate-500 dark:text-zinc-400">
                      {option.hint}
                    </small>
                  </span>
                </span>
                {selected && (
                  <Check size={15} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
      <RegionalCurrencyBlock
        preferences={preferences}
        saving={saving}
        onUpdatePreference={onUpdatePreference}
      />
    </>
  );
}
