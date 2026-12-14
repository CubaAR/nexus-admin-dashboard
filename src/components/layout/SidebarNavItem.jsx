import { NavLink } from 'react-router-dom';
import { useUiStore } from '../../store/useUiStore';
import { focusMobileMenuButton } from './hooks/useAppShellEffects';

export function SidebarNavItem({ item, badge, isCollapsedRail, isDrawerViewport }) {
  const closeMobileNav = useUiStore((s) => s.closeMobileNav);
  const Icon = item.icon;

  return (
    <li>
      <NavLink
        to={item.path}
        onClick={() => {
          if (isDrawerViewport) {
            closeMobileNav();
            focusMobileMenuButton();
          }
        }}
        aria-label={isCollapsedRail ? item.label : undefined}
        className={({ isActive }) =>
          `group relative flex h-9 items-center rounded-lg text-sm font-medium transition-colors ${isCollapsedRail ? 'justify-center px-0' : 'gap-2.5 px-2.5'} ${
            isActive
              ? 'bg-white text-slate-950 shadow-xs ring-1 ring-black/[0.06] dark:bg-white/[0.07] dark:text-zinc-50 dark:ring-white/10'
              : 'text-slate-600 hover:bg-black/[0.035] hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              size={16}
              className={`shrink-0 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 group-hover:text-slate-600 dark:text-zinc-500 dark:group-hover:text-zinc-300'}`}
            />
            {!isCollapsedRail && <span className="min-w-0 flex-1 truncate">{item.label}</span>}
            {badge &&
              (isCollapsedRail ? (
                <span
                  aria-label={badge.label}
                  className={`absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full ${badge.tone === 'amber' ? 'bg-amber-500' : 'bg-slate-400 dark:bg-zinc-400'}`}
                />
              ) : (
                <span
                  aria-label={badge.label}
                  className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums ${
                    badge.tone === 'amber'
                      ? 'bg-amber-500/15 text-amber-700 ring-1 ring-amber-500/25 dark:bg-amber-400/15 dark:text-amber-300'
                      : 'bg-slate-200/80 text-slate-700 dark:bg-white/10 dark:text-zinc-300'
                  }`}
                >
                  {badge.count}
                </span>
              ))}
            {isCollapsedRail && (
              <span
                role="tooltip"
                className="pointer-events-none absolute top-1/2 left-full z-50 ml-2.5 flex -translate-y-1/2 items-center gap-2 rounded-md border border-line bg-card px-2.5 py-1 text-xs font-medium whitespace-nowrap text-slate-900 opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-hover:delay-300 group-focus-visible:opacity-100 dark:text-zinc-100"
              >
                <span>{item.label}</span>
                {item.shortcut && (
                  <kbd className="rounded border border-line bg-canvas px-1 py-0.5 font-mono text-xs text-slate-500 dark:text-zinc-400">
                    {item.shortcut}
                  </kbd>
                )}
              </span>
            )}
          </>
        )}
      </NavLink>
    </li>
  );
}
