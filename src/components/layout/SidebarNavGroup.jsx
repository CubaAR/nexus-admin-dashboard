import { SidebarNavItem } from './SidebarNavItem';

function getBadgeMeta(path, badges) {
  if (path === '/orders' && badges?.pending > 0) {
    return { count: badges.pending, tone: 'neutral', label: `${badges.pending} pending orders` };
  }
  if (path === '/products' && badges?.lowStock > 0) {
    return { count: badges.lowStock, tone: 'amber', label: `${badges.lowStock} low stock` };
  }
  return null;
}

export function SidebarNavGroup({ group, isCollapsedRail, isDrawerViewport, badges }) {
  return (
    <div className="space-y-1">
      {!isCollapsedRail ? (
        <p className="px-2.5 pb-1 text-xs font-semibold tracking-wider text-slate-400 uppercase dark:text-zinc-500">
          {group.label}
        </p>
      ) : (
        <div className="mx-2 my-1.5 border-t border-line first:hidden" aria-hidden="true" />
      )}
      <ul className="space-y-0.5">
        {group.items.map((item) => (
          <SidebarNavItem
            key={item.path}
            item={item}
            badge={getBadgeMeta(item.path, badges)}
            isCollapsedRail={isCollapsedRail}
            isDrawerViewport={isDrawerViewport}
          />
        ))}
      </ul>
    </div>
  );
}
