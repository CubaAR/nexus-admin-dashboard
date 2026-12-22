import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { integerFormat } from '../../../shared/utils/formatters';
export function OrdersTrendChart({ data }) {
  return (
    <section className="dashboard-card revenue-card" aria-labelledby="orders-trend-title">
      <div className="card-heading">
        <div>
          <h2 id="orders-trend-title">Orders over time</h2>
          <p>Order volume for the selected period</p>
        </div>
        <span className="chart-legend orders-legend">
          <i />
          Orders
        </span>
      </div>
      {data.length ? (
        <div
          className="revenue-chart"
          role="img"
          aria-label={`Orders trend chart with ${data.length} data points. ${data.map((point) => `${point.label}: ${integerFormat.format(point.orders)} orders`).join('; ')}`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 6, left: 2, bottom: 0 }}>
              <defs>
                <linearGradient id="ordersFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#44b7a2" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#44b7a2" stopOpacity={0.015} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#edf0f5" strokeDasharray="3 4" vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#9a9eac', fontSize: 10 }}
                tickMargin={11}
                minTickGap={18}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#9a9eac', fontSize: 10 }}
                tickFormatter={(value) => integerFormat.format(value)}
                width={45}
                allowDecimals={false}
              />
              <Tooltip
                formatter={(value) => [integerFormat.format(Number(value)), 'Orders']}
                labelStyle={{ color: '#36394c', fontSize: 12, fontWeight: 650 }}
                contentStyle={{
                  border: '1px solid #eceef4',
                  borderRadius: 9,
                  boxShadow: '0 8px 24px #25294316',
                  fontSize: 11,
                }}
              />
              <Area
                type="monotone"
                dataKey="orders"
                name="Orders"
                stroke="#44b7a2"
                strokeWidth={2.3}
                fill="url(#ordersFill)"
                activeDot={{ r: 4, strokeWidth: 2, stroke: '#fff' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="chart-empty">No order data is available for this range.</div>
      )}
      <p className="chart-accessible-copy">
        Order volume for the selected period. Select another date range to update this chart.
      </p>
    </section>
  );
}
