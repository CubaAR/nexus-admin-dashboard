import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { AnalyticsSkeleton } from '../../components/ui/RouteSkeletons';
import { useDelayedFlag } from '../../shared/hooks/useDelayedFlag';
import { AnalyticsHeader } from './components/AnalyticsHeader';
import { BiKpiStrip } from './components/BiKpiStrip';
import { FulfillmentFunnelCard } from './components/FulfillmentFunnelCard';
import { PaymentBreakdownCard } from './components/PaymentBreakdownCard';
import { RevenueAovTrendChart } from './components/RevenueAovTrendChart';
import { TopCustomersLeaderboard } from './components/TopCustomersLeaderboard';
import { useAnalyticsDashboard } from './hooks/useAnalyticsDashboard';

export function AnalyticsDashboard() {
  const bi = useAnalyticsDashboard();
  const showSkeleton = useDelayedFlag(bi.loading && !bi.orders.length);

  return (
    <div className="space-y-5">
      <AnalyticsHeader
        onExport={bi.exportReport}
        catalogPulse={bi.orders.length ? bi.catalogPulse : null}
      />
      {bi.error && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-sm text-rose-800 dark:text-rose-200"
          role="alert"
        >
          <span>{bi.error}</span>
          <button
            type="button"
            className="rounded-lg border border-rose-300 dark:border-rose-800 bg-white dark:bg-zinc-900 px-3 py-1.5 text-sm font-medium text-rose-700 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-950/50 transition-colors"
            onClick={() => void bi.reload()}
          >
            Retry
          </button>
        </div>
      )}
      {showSkeleton ? (
        <AnalyticsSkeleton />
      ) : bi.loading && !bi.orders.length ? null : !bi.orders.length && !bi.error ? (
        <section
          className="rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-8 text-center shadow-2xs flex flex-col items-center gap-3"
          aria-label="Empty analytics"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <ShoppingCart size={22} />
          </span>
          <strong className="text-base font-semibold text-slate-900 dark:text-zinc-100">
            No analytics data yet
          </strong>
          <span className="max-w-md text-sm text-slate-500 dark:text-zinc-400">
            Create orders in your workspace to populate net revenue, fulfillment funnel stages, and
            customer leaderboard insights.
          </span>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              className="rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
              to="/products"
            >
              Add products
            </Link>
            <Link
              className="rounded-lg bg-indigo-600 hover:bg-indigo-700 px-3.5 py-2 text-sm font-medium text-white transition-colors"
              to="/orders"
            >
              Create order
            </Link>
          </div>
        </section>
      ) : (
        <>
          <BiKpiStrip kpis={bi.kpis} />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <FulfillmentFunnelCard funnel={bi.funnel} />
            </div>
            <div className="lg:col-span-7">
              <RevenueAovTrendChart data={bi.trendSeries} rangeLabel={bi.rangeLabel} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <TopCustomersLeaderboard customers={bi.topCustomers} />
            </div>
            <div className="lg:col-span-5">
              <PaymentBreakdownCard data={bi.paymentBreakdown} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
