import { Hexagon, X } from 'lucide-react';

export function SidebarHeader({ isCollapsedRail, closeButtonRef, onClose }) {
  return (
    <>
      <div
        className={[
          'flex h-14 shrink-0 items-center border-b border-slate-200 dark:border-zinc-800',
          isCollapsedRail ? 'justify-center px-2' : 'justify-between px-4',
        ].join(' ')}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white dark:border dark:border-indigo-500/30 dark:bg-indigo-500/20 dark:text-indigo-300">
            <Hexagon size={16} strokeWidth={2.4} />
          </span>
          {!isCollapsedRail && (
            <span className="truncate text-[15px] font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
              Nexus<span className="font-normal text-slate-400 dark:text-zinc-500"> Admin</span>
            </span>
          )}
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100 lg:hidden"
        >
          <X size={18} />
        </button>
      </div>

      <div className={isCollapsedRail ? 'shrink-0 px-2 pt-3 pb-1' : 'shrink-0 px-3 pt-3 pb-1'}>
        <div
          className={[
            'group relative flex h-9 items-center rounded-lg border border-slate-200/80 bg-white/80 dark:border-zinc-800 dark:bg-zinc-900/80',
            isCollapsedRail ? 'justify-center px-0' : 'justify-between gap-2 px-2.5',
          ].join(' ')}
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-indigo-600 text-[11px] font-semibold text-white">
              N
              {isCollapsedRail && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-900"
                />
              )}
            </span>
            {!isCollapsedRail && (
              <span className="truncate text-[13px] font-medium text-slate-800 dark:text-zinc-200">
                Nexus Studio
              </span>
            )}
          </div>

          {!isCollapsedRail && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              Production
            </span>
          )}

          {isCollapsedRail && (
            <span
              role="tooltip"
              className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 -translate-x-1 whitespace-nowrap rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              Nexus Studio · Production
            </span>
          )}
        </div>
      </div>
    </>
  );
}
