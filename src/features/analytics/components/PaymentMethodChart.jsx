import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { exactCurrency } from '../../../shared/utils/formatters';

function PaymentTooltip({ active, payload, total }) {
  if (!active || !payload?.length) return null;
  const method = payload[0].payload;
  const share = total ? Math.round((method.amount / total) * 100) : 0;
  return (
    <div className="category-tooltip">
      <strong>{method.name}</strong>
      <span>
        {exactCurrency.format(method.amount)} · {share}% of revenue
      </span>
    </div>
  );
}

export function PaymentMethodChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.amount, 0);
  return (
    <section className="dashboard-card category-card" aria-labelledby="payment-method-title">
      <div className="card-heading">
        <div>
          <h2 id="payment-method-title">Order value by payment method</h2>
          <p>Order totals grouped by selected payment method</p>
        </div>
      </div>
      {data.length > 0 && total > 0 ? (
        <>
          <div
            className="category-chart-wrap"
            role="img"
            aria-label={`Order value by payment method: ${data.map((item) => `${item.name} ${total ? Math.round((item.amount / total) * 100) : 0}%`).join(', ')}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="amount"
                  nameKey="name"
                  innerRadius="66%"
                  outerRadius="88%"
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((method) => (
                    <Cell key={method.name} fill={method.color} />
                  ))}
                </Pie>
                <Tooltip content={<PaymentTooltip total={total} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center">
              <strong>{exactCurrency.format(total)}</strong>
              <span>Order value</span>
            </div>
          </div>
          <ul className="category-legend">
            {data.map((method) => (
              <li key={method.name}>
                <span className="category-label">
                  <i style={{ background: method.color }} />
                  {method.name}
                </span>
                <span className="category-value">
                  {total ? Math.round((method.amount / total) * 100) : 0}%
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="chart-empty">No payment data is available for this range.</div>
      )}
    </section>
  );
}
