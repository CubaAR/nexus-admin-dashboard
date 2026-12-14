import { PanelLeftClose, PanelLeftOpen, ShieldCheck } from 'lucide-react';
import { SIDEBAR_COLLAPSE_SHORTCUT } from '../../features/navigation/navigation';
import { useUiStore } from '../../store/useUiStore';

export function SidebarFooter({ isCollapsedRail }) {
  const toggleSidebarCollapsed = useUiStore((s) => s.toggleSidebarCollapsed);
  const CollapseIcon = isCollapsedRail ? PanelLeftOpen : PanelLeftClose;
  const label = isCollapsedRail ? 'Expand sidebar' : 'Collapse sidebar';

  return (
    <div className="shrink-0 border-t border-line p-2.5">
      <div
        className={`flex items-center ${isCollapsedRail ? 'justify-center' : 'justify-between gap-2'}`}
      >
        {!isCollapsedRail && (
          <span className="inline-flex min-w-0 items-center gap-1.5 rounded-md border border-line bg-card px-2 py-1 text-xs font-medium text-slate-600 dark:text-zinc-300">
            <ShieldCheck size={14} className="shrink-0 text-indigo-600 dark:text-indigo-400" />
            <span className="truncate">Workspace Admin</span>
          </span>
        )}
        <button
          type="button"
          onClick={toggleSidebarCollapsed}
          aria-label={`${label} (${SIDEBAR_COLLAPSE_SHORTCUT})`}
          title={`${label} (${SIDEBAR_COLLAPSE_SHORTCUT})`}
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-transparent px-2 text-slate-500 transition-colors hover:border-line hover:bg-black/[0.04] hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
        >
          <CollapseIcon size={15} />
          {!isCollapsedRail && (
            <kbd className="rounded border border-line bg-card px-1.5 py-0.5 font-mono text-xs text-slate-400 dark:text-zinc-500">
              {SIDEBAR_COLLAPSE_SHORTCUT}
            </kbd>
          )}
        </button>
      </div>
    </div>
  );
}
