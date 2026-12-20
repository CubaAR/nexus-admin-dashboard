import {
  BarChart3,
  Box,
  Kanban,
  LayoutDashboard,
  Package,
  ScrollText,
  Settings,
  Users,
  WalletCards,
} from 'lucide-react';

export const NAV_SECTIONS = ['Primary', 'Insights', 'Governance'];
export const SIDEBAR_COLLAPSED_KEY = 'nexus.sidebar.collapsed';
export const SIDEBAR_COLLAPSE_SHORTCUT = '[';

export function readSidebarCollapsed() {
  try {
    return window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function writeSidebarCollapsed(value) {
  try {
    window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(value));
  } catch {
    // Ignore storage write failures.
  }
}

export const routeItems = [
  {
    label: 'Overview',
    path: '/overview',
    description: 'Your workspace at a glance.',
    icon: LayoutDashboard,
    section: 'Primary',
    shortcut: 'G O',
  },
  {
    label: 'Orders',
    path: '/orders',
    description: 'Review and manage your orders.',
    icon: WalletCards,
    section: 'Primary',
  },
  {
    label: 'Products',
    path: '/products',
    description: 'Keep your product catalog organized.',
    icon: Box,
    section: 'Primary',
  },
  {
    label: 'Customers',
    path: '/customers',
    description: 'Get to know the people behind your business.',
    icon: Users,
    section: 'Primary',
  },
  {
    label: 'Tasks',
    path: '/tasks',
    description: 'Plan and track operational tasks.',
    icon: Kanban,
    section: 'Primary',
    shortcut: 'G T',
  },
  {
    label: 'Analytics',
    path: '/analytics',
    description: 'Explore performance across your business.',
    icon: BarChart3,
    section: 'Insights',
    shortcut: 'G A',
  },
  {
    label: 'Reports',
    path: '/reports',
    description: 'Find your business reports in one place.',
    icon: Package,
    section: 'Insights',
    shortcut: 'G R',
  },
  {
    label: 'Audit Log',
    path: '/audit-log',
    description: 'Inspect immutable workspace activity.',
    icon: ScrollText,
    section: 'Governance',
    shortcut: 'G L',
  },
  {
    label: 'Settings',
    path: '/settings',
    description: 'Manage your workspace preferences.',
    icon: Settings,
    section: 'Governance',
    shortcut: 'G S',
  },
];
