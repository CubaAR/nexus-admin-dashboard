import { ChevronDown } from 'lucide-react';

export function SecuritySessionPanel({ preferences, open, onToggle }) {
  return (
    <div className="pt-3.5 space-y-2.5">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
      >
        <ChevronDown
          size={15}
          className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
        {open ? 'Hide session summary' : 'View session summary'}
      </button>
      {open && (
        <dl className="grid grid-cols-2 gap-3 rounded-lg bg-slate-50 dark:bg-zinc-900 border border-slate-200/70 dark:border-zinc-800 p-3 text-sm">
          <div>
            <dt className="text-xs text-slate-400 dark:text-zinc-500">Theme mode</dt>
            <dd className="font-medium text-slate-800 dark:text-zinc-200 capitalize mt-0.5">
              {preferences.theme}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400 dark:text-zinc-500">Locale &amp; Currency</dt>
            <dd className="font-medium text-slate-800 dark:text-zinc-200 mt-0.5">
              {preferences.locale} · {preferences.currency}
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}
