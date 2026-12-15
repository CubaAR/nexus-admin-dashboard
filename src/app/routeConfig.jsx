import { lazy, Suspense } from 'react';
import {
  AnalyticsSkeleton,
  AuditLogSkeleton,
  KanbanSkeleton,
  OverviewSkeleton,
  ReportsSkeleton,
  SettingsSkeleton,
  TablePageSkeleton,
} from '../components/ui/RouteSkeletons';
import { RouteElement } from './routeViews';

const lazyNamed = (loader, key) => lazy(() => loader().then((m) => ({ default: m[key] })));

const OverviewDashboard = lazyNamed(
  () => import('../features/overview/OverviewDashboard'),
  'OverviewDashboard',
);
const AnalyticsDashboard = lazyNamed(
  () => import('../features/analytics/AnalyticsDashboard'),
  'AnalyticsDashboard',
);
const OrdersPage = lazyNamed(() => import('../features/orders/OrdersPage'), 'OrdersPage');
const ProductsPage = lazyNamed(() => import('../features/products/ProductsPage'), 'ProductsPage');
const CustomersPage = lazyNamed(
  () => import('../features/customers/CustomersPage'),
  'CustomersPage',
);
const TasksPage = lazyNamed(() => import('../features/tasks/TasksPage'), 'TasksPage');
const ReportsPage = lazyNamed(() => import('../features/reports/ReportsPage'), 'ReportsPage');
const AuditLogPage = lazyNamed(() => import('../features/audit/AuditLogPage'), 'AuditLogPage');
const SettingsPage = lazyNamed(() => import('../features/settings/SettingsPage'), 'SettingsPage');

const ORDER_COLS = ['Order ID', 'Customer', 'Date', 'Total', 'Payment', 'Status'];
const PRODUCT_COLS = ['Product', 'SKU', 'Category', 'Price', 'Stock', 'Status'];
const CUSTOMER_COLS = ['Customer', 'Email', 'Orders', 'Total Spent', 'Status', 'Joined'];

const LAZY_ROUTES = {
  '/overview': [OverviewDashboard, <OverviewSkeleton />],
  '/analytics': [AnalyticsDashboard, <AnalyticsSkeleton />],
  '/orders': [OrdersPage, <TablePageSkeleton columns={ORDER_COLS} rows={6} showToolbar />],
  '/products': [ProductsPage, <TablePageSkeleton columns={PRODUCT_COLS} rows={6} showToolbar />],
  '/customers': [
    CustomersPage,
    <TablePageSkeleton columns={CUSTOMER_COLS} rows={6} withAvatar showToolbar />,
  ],
  '/tasks': [TasksPage, <KanbanSkeleton />],
  '/reports': [ReportsPage, <ReportsSkeleton />],
  '/audit': [AuditLogPage, <AuditLogSkeleton />],
  '/audit-log': [AuditLogPage, <AuditLogSkeleton />],
  '/settings': [SettingsPage, <SettingsSkeleton />],
};

export function renderLazyRoute(path) {
  const entry = LAZY_ROUTES[path];
  if (!entry) return <RouteElement path={path} />;
  const [Component, fallback] = entry;
  return (
    <Suspense fallback={fallback}>
      <Component />
    </Suspense>
  );
}
