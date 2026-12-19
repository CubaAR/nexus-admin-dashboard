import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { compactCurrency, currency } from '../../shared/utils/formatters';
import { EmptyState } from '../ui/EmptyState';
import { RevenueTooltip } from './RevenueTooltip';

const TICK = { fill: '#9a9eac', fontSize: 11 };

export function RevenueChart({
  data,
  description = 'Daily gross order value for the selected period',
  className = '',
}) {
  return (
    <section
      className={`flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/70 ${className}`.trim()}
      aria-labelledby="revenue-title"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="revenue-title"
            className="text-base font-semibold text-slate-900 dark:text-zinc-100"
          >
            Gross order value over time
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-zinc-400">{description}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-indigo-500" />
          Order value
        </span>
      </div>
      {data.length ? (
        <div
          className="mt-4 h-72 w-full"
          role="img"
          aria-label={`Gross order value area chart with ${data.length} data points. ${data.map((p) => `${p.label}: ${currency.format(p.revenue)}`).join('; ')}`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 6, left: 2, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7167e9" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#7167e9" stopOpacity={0.015} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={TICK}
                tickMargin={11}
                minTickGap={18}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={TICK}
                tickFormatter={(v) => compactCurrency.format(v)}
                width={55}
              />
              <Tooltip content={<RevenueTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#7167e9"
                strokeWidth={1.5}
                fill="url(#revenueFill)"
                activeDot={{ r: 4, strokeWidth: 2, stroke: '#fff' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <EmptyState
          variant="first-use"
          title="No revenue data"
          description="No revenue data is available for this range."
        />
      )}
      <p className="mt-3 text-xs text-slate-500 dark:text-zinc-400">
        Revenue uses your selected display currency. Choose a different date range above to update
        this chart.
      </p>
    </section>
  );
}
