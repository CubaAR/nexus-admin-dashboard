import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { exactCurrency } from '../../shared/utils/formatters';

function CategoryTooltip({ active, payload, total }) {
  if (!active || !payload?.length) return null;
  const sale = payload[0].payload;
  return (
    <div className="category-tooltip">
      <strong>{sale.name}</strong>
      <span>
        {exactCurrency.format(sale.amount)} · {total ? Math.round((sale.amount / total) * 100) : 0}%
      </span>
    </div>
  );
}

export function CategorySalesChart({ data, title = 'Sales by category', className = '' }) {
  const total = data.reduce((sum, item) => sum + item.amount, 0);
  return (
    <section
      className={`dashboard-card category-card ${className}`.trim()}
      aria-labelledby="category-title"
    >
      <div className="card-heading">
        <div>
          <h2 id="category-title">{title}</h2>
          <p>Order value distribution</p>
        </div>
      </div>
      {data.length > 0 && total > 0 ? (
        <>
          <div
            className="category-chart-wrap"
            role="img"
            aria-label={`Donut chart showing order value distribution: ${data.map((item) => `${item.name} ${total ? Math.round((item.amount / total) * 100) : 0}%`).join(', ')}`}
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
                  {data.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip content={<CategoryTooltip total={total} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center">
              <strong>{exactCurrency.format(total)}</strong>
              <span>Total sales</span>
            </div>
          </div>
          <ul className="category-legend">
            {data.map((item) => (
              <li key={item.name}>
                <span className="category-label">
                  <i style={{ background: item.color }} />
                  {item.name}
                </span>
                <span className="category-value">
                  {total ? Math.round((item.amount / total) * 100) : 0}%
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="chart-empty">No category sales data is available for this range.</div>
      )}
    </section>
  );
}
