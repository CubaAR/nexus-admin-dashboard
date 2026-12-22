import { EmptyState } from '../../../components/ui/EmptyState';
import { RevenueAovHeader } from './RevenueAovHeader';
import { RevenueAovPlot } from './RevenueAovPlot';

export function RevenueAovTrendChart({ data, rangeLabel }) {
  return (
    <section
      className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/70"
      aria-labelledby="revenue-aov-title"
    >
      <RevenueAovHeader rangeLabel={rangeLabel} />
      {data.length ? (
        <RevenueAovPlot data={data} />
      ) : (
        <EmptyState
          className="mt-4 h-72"
          variant="first-use"
          title="No active revenue"
          description="No active revenue recorded in this date range."
        />
      )}
    </section>
  );
}
