import { KPI_GRID } from '../../shared/constants/layouts';
import { ChartSkeleton, KpiSkeleton, TableSkeleton } from './Skeleton';

export { OverviewSkeleton } from './OverviewSkeleton';
export {
  AuditLogSkeleton,
  KanbanSkeleton,
  ReportsSkeleton,
  SettingsSkeleton,
} from './WorkspaceSkeletons';

export function AnalyticsSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true">
      <span className="sr-only">Loading…</span>
      <div className={KPI_GRID}>
        {[0, 1, 2, 3].map((i) => (
          <KpiSkeleton key={i} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <ChartSkeleton className="lg:col-span-5" heightClass="h-64" />
        <ChartSkeleton className="lg:col-span-7" heightClass="h-64" />
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <TableSkeleton
          className="lg:col-span-7"
          columns={['Customer', 'Orders', 'Avg Order', 'Total Spent']}
          rows={5}
          withAvatar
        />
        <ChartSkeleton className="lg:col-span-5" heightClass="h-64" />
      </div>
    </div>
  );
}

export function TablePageSkeleton({
  columns,
  rows = 6,
  withAvatar = false,
  showToolbar = true,
  showSummary = true,
}) {
  return (
    <div className="space-y-4" aria-busy="true">
      <span className="sr-only">Loading…</span>
      {showSummary && (
        <div className={KPI_GRID}>
          {[0, 1, 2, 3].map((i) => (
            <KpiSkeleton key={i} />
          ))}
        </div>
      )}
      <TableSkeleton
        columns={columns}
        rows={rows}
        withAvatar={withAvatar}
        showToolbar={showToolbar}
      />
    </div>
  );
}
