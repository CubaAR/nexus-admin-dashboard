import { Check } from 'lucide-react';
import { WORKSPACES } from '../../store/useUiStore';

export function WorkspaceSwitcherMenu({ activeId, tileGradient, onSelect }) {
  return (
    <div
      role="listbox"
      aria-label="Workspaces"
      className="absolute top-14 left-2.5 z-50 w-56 rounded-xl border border-line bg-card p-1.5 shadow-lg ring-1 ring-black/[0.04] dark:ring-white/[0.06]"
    >
      {WORKSPACES.map((ws) => {
        const selected = ws.id === activeId;
        return (
          <button
            key={ws.id}
            type="button"
            role="option"
            aria-selected={selected}
            onClick={() => onSelect(ws.id)}
            className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors ${selected ? 'bg-black/[0.04] dark:bg-white/[0.07]' : 'hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'}`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white shadow-xs ${tileGradient[ws.id]}`}
            >
              N
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
                {ws.name}
              </span>
              <span className="block truncate text-xs text-slate-500 dark:text-zinc-400">
                {ws.env}
              </span>
            </span>
            {selected && (
              <Check size={14} className="shrink-0 text-indigo-600 dark:text-indigo-400" />
            )}
          </button>
        );
      })}
    </div>
  );
}
