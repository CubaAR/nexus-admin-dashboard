import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { EmptyState } from '../../../components/ui/EmptyState';
import { compactCurrency, exactCurrency, integerFormat } from '../../../shared/utils/formatters';
import { PaymentBreakdownList } from './PaymentBreakdownList';

function PaymentBreakdownTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  if (!item) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg tabular-nums dark:border-zinc-800 dark:bg-zinc-900">
      <div className="font-semibold text-slate-900 dark:text-zinc-100">{item.name}</div>
      <div className="mt-1 text-slate-600 dark:text-zinc-300">
        {exactCurrency.format(item.amount)} · {item.percentage.toFixed(1)}%
      </div>
      <div className="text-slate-500 dark:text-zinc-400">
        {integerFormat.format(item.count)} order{item.count === 1 ? '' : 's'}
      </div>
    </div>
  );
}

export function PaymentBreakdownCard({ data }) {
  const totalAmount = data.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section
      className="rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 shadow-2xs flex flex-col justify-between"
      aria-labelledby="payment-breakdown-title"
    >
      <div>
        <h2
          id="payment-breakdown-title"
          className="text-base font-semibold text-slate-900 dark:text-zinc-100"
        >
          Payment method breakdown
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-zinc-400">
          Net revenue share across checkout methods
        </p>
      </div>
      {data.length > 0 && totalAmount > 0 ? (
        <div className="mt-4 space-y-4">
          <div
            className="relative h-44 w-full"
            role="img"
            aria-label={`Payment method breakdown: ${data.map((i) => `${i.name} ${i.percentage.toFixed(1)}%`).join(', ')}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="amount"
                  nameKey="name"
                  innerRadius="64%"
                  outerRadius="88%"
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((m) => (
                    <Cell key={m.name} fill={m.color} />
                  ))}
                </Pie>
                <Tooltip content={<PaymentBreakdownTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <strong className="text-base font-semibold text-slate-900 dark:text-zinc-100 tabular-nums">
                {compactCurrency.format(totalAmount)}
              </strong>
              <span className="text-xs text-slate-500 dark:text-zinc-400">Net revenue</span>
            </div>
          </div>
          <PaymentBreakdownList data={data} />
        </div>
      ) : (
        <EmptyState
          className="mt-4 h-48"
          variant="first-use"
          title="No payment data"
          description="No payment data is available for this range."
        />
      )}
    </section>
  );
}
