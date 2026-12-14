import { CARD_BASE, KPI_GRID, OVERVIEW_GRID } from '../../shared/constants/layouts';
import { ChartSkeleton, KpiSkeleton, Sk, TableSkeleton } from './Skeleton';

function CompactListCard({ rows = 4 }) {
  return (
    <div className={`${CARD_BASE} space-y-3 p-5`} aria-hidden="true">
      <div className="flex items-center justify-between">
        <Sk className="h-4 w-28" />
        <Sk className="h-3.5 w-16" />
      </div>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center justify-between gap-3 py-1">
          <div className="flex items-center gap-2.5">
            <Sk className="h-8 w-8 rounded-lg" />
            <div className="space-y-1.5">
              <Sk className="h-3.5 w-28" />
              <Sk className="h-3 w-20" />
            </div>
          </div>
          <Sk className="h-3.5 w-14" />
        </div>
      ))}
    </div>
  );
}

export function OverviewSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true">
      <span className="sr-only">Loading…</span>
      <div className={KPI_GRID}>
        {[0, 1, 2, 3].map((i) => (
          <KpiSkeleton key={i} />
        ))}
      </div>
      <div className={`${CARD_BASE} flex items-center justify-between gap-4`}>
        <div className="space-y-1.5">
          <Sk className="h-4 w-36" />
          <Sk className="h-3 w-64" />
        </div>
        <Sk className="h-8 w-24 rounded-lg" />
      </div>
      <div className={OVERVIEW_GRID}>
        <ChartSkeleton className="xl:col-span-2" heightClass="h-64" />
        <ChartSkeleton heightClass="h-64" />
      </div>
      <div className={OVERVIEW_GRID}>
        <TableSkeleton
          className="xl:col-span-2"
          columns={['Order', 'Customer', 'Status', 'Total', 'Date']}
          rows={5}
        />
        <div className="space-y-4">
          <CompactListCard rows={4} />
          <CompactListCard rows={4} />
        </div>
      </div>
    </div>
  );
}
