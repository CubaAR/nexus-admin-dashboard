import { CategorySalesChart } from '../../components/charts/CategorySalesChart';
import { RevenueChart } from '../../components/charts/RevenueChart';
import { OverviewSkeleton } from '../../components/ui/RouteSkeletons';
import { useDelayedFlag } from '../../shared/hooks/useDelayedFlag';
import { ActionRequiredCard } from './components/ActionRequiredCard';
import { DashboardHeader } from './components/DashboardHeader';
import { OverviewEmptyState } from './components/OverviewEmptyState';
import { OverviewKpiGrid } from './components/OverviewKpiGrid';
import { RecentActivity } from './components/RecentActivity';
import { RecentOrdersTable } from './components/RecentOrdersTable';
import { TopProducts } from './components/TopProducts';
import { useOverviewDashboard } from './hooks/useOverviewDashboard';

export function OverviewDashboard() {
  const {
    metrics,
    categories,
    orders,
    recentOrders,
    topProducts,
    activityItems,
    actionRequired,
    loading,
    error,
    reload,
    exportReport,
  } = useOverviewDashboard();
  const showSkeleton = useDelayedFlag(loading && !orders.length);

  return (
    <div className="space-y-4">
      <DashboardHeader onExport={exportReport} />
      {error && (
        <div className="auth-alert auth-alert-error" role="alert">
          <span>{error} </span>
          <button type="button" className="orders-clear-button" onClick={() => void reload()}>
            Retry
          </button>
        </div>
      )}
      {showSkeleton ? (
        <OverviewSkeleton />
      ) : loading && !orders.length ? null : !orders.length && !error ? (
        <OverviewEmptyState />
      ) : (
        <>
          <OverviewKpiGrid metrics={metrics} />
          <ActionRequiredCard actionRequired={actionRequired} />
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-12" aria-label="Sales analytics">
            <RevenueChart className="p-5! lg:col-span-8" data={metrics.revenueSeries} />
            <CategorySalesChart className="p-5! lg:col-span-4" data={categories} />
          </section>
          <section className="grid grid-cols-1 gap-4 xl:grid-cols-12" aria-label="Store details">
            <RecentOrdersTable className="p-5! xl:col-span-8" orders={recentOrders} />
            <div className="xl:col-span-4 space-y-4">
              <TopProducts className="p-5!" products={topProducts} />
              <RecentActivity className="p-5!" items={activityItems} />
            </div>
          </section>
        </>
      )}
    </div>
  );
}
