import { Printer } from 'lucide-react';
import { exactCurrency, formatDate } from '../../../shared/utils/formatters';

const GST_RATE = 0.18;

export function OrderInvoicePreview({ order }) {
  const items = Array.isArray(order.items) ? order.items : [];
  const total = Number(order.amount) || 0;
  const subtotal = total / (1 + GST_RATE);
  const totalTax = total - subtotal;
  const cgst = totalTax / 2;
  const sgst = totalTax / 2;

  return (
    <section
      aria-label="Invoice preview"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 print:border-none print:p-0 print:shadow-none"
    >
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Tax Invoice
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            INV-{order.id} ·{' '}
            {formatDate(order.date, { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 print:hidden"
        >
          <Printer size={14} />
          Print invoice
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <th className="py-2 font-medium">Item</th>
              <th className="py-2 text-right font-medium">Qty</th>
              <th className="py-2 text-right font-medium">Rate</th>
              <th className="py-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {items.map((item, idx) => {
              const qty = Number(item.quantity ?? 1);
              const unitPrice = Number(
                item.price ?? item.unitPrice ?? (items.length === 1 ? total / (qty || 1) : 0),
              );
              const lineTotal = Number(item.total ?? qty * unitPrice);
              return (
                <tr key={item.id ?? `${item.name ?? 'item'}-${idx}`}>
                  <td className="py-2 pr-2 font-medium text-slate-800 dark:text-slate-200">
                    {item.name || item.productName || item.title || `Item ${idx + 1}`}
                  </td>
                  <td className="py-2 text-right tabular-nums text-slate-600 dark:text-slate-300">
                    {qty}
                  </td>
                  <td className="py-2 text-right tabular-nums text-slate-600 dark:text-slate-300">
                    {exactCurrency.format(unitPrice)}
                  </td>
                  <td className="py-2 text-right font-medium tabular-nums text-slate-900 dark:text-slate-100">
                    {exactCurrency.format(lineTotal)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <dl className="mt-3 space-y-1.5 border-t border-slate-200 pt-3 text-sm dark:border-slate-800">
        <div className="flex justify-between text-slate-500 dark:text-slate-400">
          <dt>Taxable subtotal (excl. GST)</dt>
          <dd className="tabular-nums">{exactCurrency.format(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-slate-500 dark:text-slate-400">
          <dt>CGST (9%)</dt>
          <dd className="tabular-nums">{exactCurrency.format(cgst)}</dd>
        </div>
        <div className="flex justify-between text-slate-500 dark:text-slate-400">
          <dt>SGST (9%)</dt>
          <dd className="tabular-nums">{exactCurrency.format(sgst)}</dd>
        </div>
        <div className="flex justify-between border-t border-slate-100 pt-2 text-sm font-semibold text-slate-900 dark:border-slate-800 dark:text-slate-100">
          <dt>Total (incl. 18% GST)</dt>
          <dd className="tabular-nums">{exactCurrency.format(total)}</dd>
        </div>
      </dl>
    </section>
  );
}
