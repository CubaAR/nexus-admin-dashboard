import { ShoppingCart } from 'lucide-react';
import { ReportsSkeleton } from '../../components/ui/RouteSkeletons';
import { useDelayedFlag } from '../../shared/hooks/useDelayedFlag';
import { ReportsContent } from './components/ReportsContent';
import { ReportsHeader } from './components/ReportsHeader';
import { useReports } from './hooks/useReports';

export function ReportsPage() {
  const {
    reportType,
    setReportType,
    metrics,
    selectedRows,
    categories,
    paymentMethods: payments,
    loading,
    error,
    reload,
    rangeLabel,
    download,
  } = useReports();
  const showSkeleton = useDelayedFlag(loading && !selectedRows.length);

  return (
    <div
      className={`reports-page ${reportType === 'daily' ? 'is-daily-report' : ''}`}
      id="printable-report"
    >
      <ReportsHeader
        reportType={reportType}
        selectedRows={selectedRows}
        onReportTypeChange={setReportType}
        onDownload={download}
      />
      {error && (
        <div className="auth-alert auth-alert-error" role="alert">
          <span>{error} </span>
          <button type="button" className="orders-clear-button" onClick={() => void reload()}>
            Retry
          </button>
        </div>
      )}
      {showSkeleton ? (
        <ReportsSkeleton />
      ) : loading && !selectedRows.length ? null : !selectedRows.length ? (
        <section className="management-empty dashboard-card">
          <ShoppingCart size={25} />
          <strong>No report data for this period</strong>
          <span>
            Create orders or choose another date range to view and export business performance.
          </span>
        </section>
      ) : (
        <ReportsContent
          metrics={metrics}
          categories={categories}
          payments={payments}
          selectedRows={selectedRows}
          reportType={reportType}
          rangeLabel={rangeLabel}
        />
      )}
    </div>
  );
}
