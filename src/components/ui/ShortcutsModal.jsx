import { Keyboard, X } from 'lucide-react';
import { SHORTCUT_GROUPS } from '../../shared/constants/shortcuts';
import { useUiStore } from '../../store/useUiStore';

export function ShortcutsModal() {
  const open = useUiStore((s) => s.shortcutsOpen);
  const onClose = useUiStore((s) => s.closeShortcuts);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-modal-title"
        data-shortcuts-modal="true"
        className="animate-page-enter w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-zinc-800">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
              <Keyboard size={16} />
            </span>
            <div>
              <h2
                id="shortcuts-modal-title"
                className="text-base font-semibold text-slate-900 dark:text-zinc-100"
              >
                Keyboard Shortcuts
              </h2>
              <p className="text-sm text-slate-500 dark:text-zinc-400">
                Navigate Nexus faster without leaving the keyboard.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close shortcuts modal"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X size={16} />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SHORTCUT_GROUPS.map((group, idx) => (
            <section key={group.title} className={idx === 2 ? 'sm:col-span-2' : ''}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                {group.title}
              </h3>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-50/90 dark:text-zinc-300 dark:hover:bg-zinc-800/50"
                  >
                    <span>{item.label}</span>
                    <span className="flex shrink-0 items-center gap-1">
                      {item.keys.map((key) => (
                        <kbd
                          key={key}
                          className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-xs font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                        >
                          {key}
                        </kbd>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
