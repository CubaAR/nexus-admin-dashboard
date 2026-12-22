import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { compactCurrency } from '../../../shared/utils/formatters';
import { RevenueAovTooltip } from './RevenueAovTooltip';

const TICK_SLATE = { fill: '#94a3b8', fontSize: 11 };
const TICK_EMERALD = { fill: '#10b981', fontSize: 11 };

export function RevenueAovPlot({ data }) {
  return (
    <div
      className="mt-4 h-72 w-full"
      role="img"
      aria-label={`Net revenue and average order value chart across ${data.length} intervals`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 8, left: 2, bottom: 0 }}>
          <defs>
            <linearGradient id="biNetRevenueFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={TICK_SLATE}
            tickMargin={10}
            minTickGap={22}
          />
          <YAxis
            yAxisId="revenue"
            tickLine={false}
            axisLine={false}
            tick={TICK_SLATE}
            tickFormatter={(v) => compactCurrency.format(v)}
            width={56}
          />
          <YAxis
            yAxisId="aov"
            orientation="right"
            tickLine={false}
            axisLine={false}
            tick={TICK_EMERALD}
            tickFormatter={(v) => compactCurrency.format(v)}
            width={54}
          />
          <Tooltip content={<RevenueAovTooltip />} />
          <Area
            yAxisId="revenue"
            type="monotone"
            dataKey="netRevenue"
            name="Net revenue"
            stroke="#6366f1"
            strokeWidth={1.5}
            fill="url(#biNetRevenueFill)"
            activeDot={{ r: 4, strokeWidth: 2, stroke: '#fff' }}
          />
          <Line
            yAxisId="aov"
            type="monotone"
            dataKey="aov"
            name="Average order value"
            stroke="#10b981"
            strokeWidth={1.5}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 2, stroke: '#fff' }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
