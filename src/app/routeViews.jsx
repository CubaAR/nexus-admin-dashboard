import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import {
  AnalyticsSkeleton,
  AuditLogSkeleton,
  KanbanSkeleton,
  OverviewSkeleton,
  ReportsSkeleton,
  SettingsSkeleton,
  TablePageSkeleton,
} from '../components/ui/RouteSkeletons';

const lazyPage = (loader, name) => lazy(() => loader().then((m) => ({ default: m[name] })));

const OverviewDashboard = lazyPage(
  () => import('../features/overview/OverviewDashboard'),
  'OverviewDashboard',
);
const AnalyticsDashboard = lazyPage(
  () => import('../features/analytics/AnalyticsDashboard'),
  'AnalyticsDashboard',
);
const OrdersPage = lazyPage(() => import('../features/orders/OrdersPage'), 'OrdersPage');
const CustomersPage = lazyPage(
  () => import('../features/customers/CustomersPage'),
  'CustomersPage',
);
const ProductsPage = lazyPage(() => import('../features/products/ProductsPage'), 'ProductsPage');
const ReportsPage = lazyPage(() => import('../features/reports/ReportsPage'), 'ReportsPage');
const SettingsPage = lazyPage(() => import('../features/settings/SettingsPage'), 'SettingsPage');
const TasksPage = lazyPage(() => import('../features/tasks/TasksPage'), 'TasksPage');
const AuditLogPage = lazyPage(() => import('../features/audit/AuditLogPage'), 'AuditLogPage');

export function NotFoundPage() {
  return (
    <section className="placeholder-panel" aria-labelledby="not-found-heading">
      <div className="placeholder-orbit" aria-hidden="true">
        <SearchX size={24} />
      </div>
      <h1 id="not-found-heading">404 — Page not found</h1>
      <p>The page you requested does not exist or may have moved.</p>
      <Link className="orders-export-button" to="/overview">
        Back to Overview
      </Link>
    </section>
  );
}

const ROUTE_MAP = {
  '/overview': () => ({ page: <OverviewDashboard />, fallback: <OverviewSkeleton /> }),
  '/analytics': () => ({ page: <AnalyticsDashboard />, fallback: <AnalyticsSkeleton /> }),
  '/orders': () => ({
    page: <OrdersPage />,
    fallback: (
      <TablePageSkeleton
        showSummary
        columns={['Order ID', 'Customer', 'Date', 'Payment', 'Status', 'Total', 'Actions']}
      />
    ),
  }),
  '/customers': () => ({
    page: <CustomersPage />,
    fallback: (
      <TablePageSkeleton
        showSummary
        columns={['Customer', 'Email', 'Orders', 'Total Spent', 'Status', 'Joined']}
      />
    ),
  }),
  '/products': () => ({
    page: <ProductsPage />,
    fallback: (
      <TablePageSkeleton
        showSummary
        columns={['Product', 'SKU', 'Category', 'Price', 'Stock', 'Status']}
      />
    ),
  }),
  '/reports': () => ({ page: <ReportsPage />, fallback: <ReportsSkeleton /> }),
  '/settings': () => ({ page: <SettingsPage />, fallback: <SettingsSkeleton /> }),
  '/tasks': () => ({ page: <TasksPage />, fallback: <KanbanSkeleton /> }),
  '/audit-log': () => ({ page: <AuditLogPage />, fallback: <AuditLogSkeleton /> }),
};

export function RouteElement({ path }) {
  const entry = ROUTE_MAP[path]?.();
  if (!entry) return <NotFoundPage />;
  return <Suspense fallback={entry.fallback}>{entry.page}</Suspense>;
}
