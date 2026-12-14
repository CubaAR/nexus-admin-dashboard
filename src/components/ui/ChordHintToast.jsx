import { CHORD_TARGETS } from '../../shared/hooks/useKeyboardShortcuts';

export function ChordHintToast({ visible }) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-page-enter pointer-events-none fixed bottom-5 right-5 z-50 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-3.5 py-2 text-xs text-slate-700 shadow-lg backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-200"
    >
      <span className="font-semibold text-indigo-600 dark:text-indigo-400">G →</span>
      {CHORD_TARGETS.map((item) => (
        <span key={item.key} className="inline-flex items-center gap-1">
          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase dark:border-zinc-700 dark:bg-zinc-800">
            {item.key}
          </kbd>
          <span className="text-slate-500 dark:text-zinc-400">{item.label}</span>
        </span>
      ))}
    </div>
  );
}
