import { CARD_BASE, KPI_GRID } from '../../shared/constants/layouts';
import { ChartSkeleton, KpiSkeleton, Sk, TableSkeleton } from './Skeleton';

export { KanbanSkeleton } from './KanbanSkeleton';

export function ReportsSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true">
      <span className="sr-only">Loading…</span>
      <div className={KPI_GRID}>
        {[0, 1, 2, 3].map((i) => (
          <KpiSkeleton key={i} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartSkeleton heightClass="h-60" />
        <ChartSkeleton heightClass="h-60" />
      </div>
      <TableSkeleton columns={['Period', 'Orders', 'Revenue', 'Avg Order', 'Refunds']} rows={6} />
    </div>
  );
}

export function AuditLogSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true">
      <span className="sr-only">Loading…</span>
      <div className={`${CARD_BASE} flex flex-wrap items-center justify-between gap-3`}>
        <Sk className="h-9 w-64 rounded-lg" />
        <div className="flex flex-wrap items-center gap-2">
          <Sk className="h-9 w-32 rounded-lg" />
          <Sk className="h-9 w-32 rounded-lg" />
          <Sk className="h-5 w-20 rounded-full" />
        </div>
      </div>
      <TableSkeleton columns={['Timestamp', 'Actor', 'Action', 'Entity', 'Details']} rows={7} />
    </div>
  );
}

export function SettingsSkeleton() {
  return (
    <div
      className="max-w-4xl divide-y divide-slate-200/80 dark:divide-zinc-800/80"
      aria-busy="true"
    >
      <span className="sr-only">Loading…</span>
      {[0, 1, 2].map((section) => (
        <div key={section} className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
          <div className="space-y-2">
            <Sk className="h-4 w-32" />
            <Sk className="h-3 w-48" />
          </div>
          <div className={`${CARD_BASE} space-y-4 p-5 md:col-span-2`}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Sk className="h-9 w-full rounded-lg" />
              <Sk className="h-9 w-full rounded-lg" />
            </div>
            <Sk className="h-9 w-full rounded-lg" />
            <div className="flex justify-end gap-2 pt-1">
              <Sk className="h-9 w-20 rounded-lg" />
              <Sk className="h-9 w-28 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
