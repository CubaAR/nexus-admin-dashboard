import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { routeItems } from '../../features/navigation/navigation';
import { useUiStore } from '../../store/useUiStore';
import { HeaderActions } from './HeaderActions';

export function Header() {
  const location = useLocation();
  const mobileOpen = useUiStore((s) => s.mobileNavOpen);
  const openMobileNav = useUiStore((s) => s.openMobileNav);
  const workspaceMode = useUiStore((s) => s.workspaceMode);
  const setActiveHeaderMenu = useUiStore((s) => s.setActiveHeaderMenu);

  const pageTitle =
    routeItems.find((item) => item.path === location.pathname)?.label ?? 'Page not found';

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setActiveHeaderMenu('search');
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setActiveHeaderMenu]);

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-line bg-canvas/80 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          id="mobile-menu-toggle"
          type="button"
          onClick={openMobileNav}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-slate-600 transition-colors hover:bg-black/[0.04] hover:text-slate-900 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100 lg:hidden"
        >
          <Menu size={16} />
        </button>
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden truncate font-normal text-slate-500 dark:text-zinc-400 sm:inline">
            Workspace
          </span>
          <span className="hidden text-slate-300 dark:text-zinc-700 sm:inline" aria-hidden="true">
            /
          </span>
          <span className="truncate font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
            {pageTitle}
          </span>
          {workspaceMode === 'sandbox' && (
            <span className="inline-flex shrink-0 items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold tracking-wider text-amber-700 uppercase dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300">
              SANDBOX
            </span>
          )}
        </nav>
      </div>
      <HeaderActions />
    </header>
  );
}
