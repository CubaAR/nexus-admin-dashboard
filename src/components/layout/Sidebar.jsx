import { useEffect, useRef } from 'react';
import { NAV_SECTIONS, routeItems } from '../../features/navigation/navigation';
import { useWorkspaceResource } from '../../shared/api/useWorkspaceResource';
import { useUiStore } from '../../store/useUiStore';
import { SidebarFooter } from './SidebarFooter';
import { SidebarNavGroup } from './SidebarNavGroup';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';
import { focusMobileMenuButton } from './hooks/useAppShellEffects';

const FOCUSABLE =
  'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),[tabindex]:not([tabindex="-1"])';
const NAV_GROUPS = NAV_SECTIONS.map((label) => ({
  label,
  items: routeItems.filter((item) => item.section === label),
}));

export function Sidebar() {
  const sidebarRef = useRef(null);
  const closeButtonRef = useRef(null);
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const mobileOpen = useUiStore((s) => s.mobileNavOpen);
  const isDrawerViewport = useUiStore((s) => s.mobileViewport);
  const closeMobileNav = useUiStore((s) => s.closeMobileNav);
  const { items: orders } = useWorkspaceResource('orders');
  const { items: products } = useWorkspaceResource('products');

  const badges = {
    pending: orders.filter(
      (o) => String(o?.orderStatus ?? o?.status ?? '').toLowerCase() === 'pending',
    ).length,
    lowStock: products.filter((p) => Number.isFinite(Number(p?.stock)) && Number(p.stock) <= 10)
      .length,
  };

  const isCollapsedRail = collapsed && !isDrawerViewport;
  const inactiveDrawer = isDrawerViewport && !mobileOpen;

  useEffect(() => {
    if (!isDrawerViewport || !mobileOpen) return undefined;
    closeButtonRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeMobileNav();
        focusMobileMenuButton();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, isDrawerViewport, closeMobileNav]);

  function handleKeyDown(event) {
    if (!isDrawerViewport || !mobileOpen || event.key !== 'Tab' || !sidebarRef.current) return;
    const list = [...sidebarRef.current.querySelectorAll(FOCUSABLE)].filter((e) => e.offsetParent);
    if (!list.length) return event.preventDefault();
    const [first, last] = [list[0], list[list.length - 1]];
    if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  const asideCls = `fixed inset-y-0 left-0 z-50 flex h-dvh w-[244px] shrink-0 flex-col select-none bg-sidebar border-r border-line text-slate-700 dark:text-zinc-300 transition-[width,transform] duration-200 ease-out lg:sticky lg:top-0 lg:z-30 lg:translate-x-0 lg:shadow-none ${mobileOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'} ${isCollapsedRail ? 'lg:w-[64px]' : 'lg:w-[244px]'}`;
  const navCls = `flex-1 min-h-0 space-y-4 px-2.5 py-3 ${isCollapsedRail ? 'overflow-visible' : 'overflow-y-auto overflow-x-hidden'}`;

  return (
    <aside
      ref={sidebarRef}
      onKeyDown={handleKeyDown}
      inert={inactiveDrawer}
      aria-hidden={inactiveDrawer}
      className={asideCls}
    >
      <WorkspaceSwitcher isCollapsedRail={isCollapsedRail} closeButtonRef={closeButtonRef} />
      <nav id="primary-navigation" aria-label="Main navigation" className={navCls}>
        {NAV_GROUPS.map((group) => (
          <SidebarNavGroup
            key={group.label}
            group={group}
            isCollapsedRail={isCollapsedRail}
            isDrawerViewport={isDrawerViewport}
            badges={badges}
          />
        ))}
      </nav>
      <SidebarFooter isCollapsedRail={isCollapsedRail} />
    </aside>
  );
}
