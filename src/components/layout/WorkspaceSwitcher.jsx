import { useEffect, useRef, useState } from 'react';
import { ChevronsUpDown, X } from 'lucide-react';
import { WORKSPACES, useUiStore } from '../../store/useUiStore';
import { WorkspaceSwitcherMenu } from './WorkspaceSwitcherMenu';
import { focusMobileMenuButton } from './hooks/useAppShellEffects';

const TILE_GRADIENT = {
  studio: 'bg-gradient-to-br from-indigo-500 to-violet-600 shadow-indigo-500/20',
  sandbox: 'bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-500/20',
};

export function WorkspaceSwitcher({ isCollapsedRail, closeButtonRef }) {
  const [open, setOpen] = useState(false);
  const mode = useUiStore((s) => s.workspaceMode);
  const setMode = useUiStore((s) => s.setWorkspaceMode);
  const closeMobileNav = useUiStore((s) => s.closeMobileNav);
  const containerRef = useRef(null);
  const active = WORKSPACES.find((w) => w.id === mode) ?? WORKSPACES[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => !containerRef.current?.contains(e.target) && setOpen(false);
    const onKeyDown = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative flex h-14 shrink-0 items-center gap-1.5 border-b border-line px-2.5"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${active.name} (${active.env}) — switch workspace`}
        title={isCollapsedRail ? `${active.name} (${active.env})` : undefined}
        className={`flex min-w-0 flex-1 items-center rounded-lg p-1.5 text-left transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06] ${isCollapsedRail ? 'justify-center' : 'gap-2.5'}`}
      >
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white shadow-xs ${TILE_GRADIENT[active.id]}`}
        >
          N
        </span>
        {!isCollapsedRail && (
          <>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-sm font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
                {active.name}
              </span>
              <span className="block truncate text-xs text-slate-500 dark:text-zinc-400">
                {active.env}
              </span>
            </span>
            <ChevronsUpDown size={14} className="shrink-0 text-slate-400 dark:text-zinc-500" />
          </>
        )}
      </button>
      {!isCollapsedRail && (
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => {
            closeMobileNav();
            focusMobileMenuButton();
          }}
          aria-label="Close navigation menu"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-black/[0.04] hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100 lg:hidden"
        >
          <X size={16} />
        </button>
      )}
      {open && (
        <WorkspaceSwitcherMenu
          activeId={active.id}
          tileGradient={TILE_GRADIENT}
          onSelect={(id) => {
            setMode(id);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
