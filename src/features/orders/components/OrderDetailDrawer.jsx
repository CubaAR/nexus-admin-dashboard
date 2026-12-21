import { useEffect } from 'react';
import { CreditCard, Mail, User, X } from 'lucide-react';
import { StatusBadge } from '../../../components/data-display/StatusBadge';
import { formatDate } from '../../../shared/utils/formatters';
import { OrderFulfillmentStepper } from './OrderFulfillmentStepper';
import { OrderInvoicePreview } from './OrderInvoicePreview';

export function OrderDetailDrawer({ order, updating, onClose, onStatusChange }) {
  useEffect(() => {
    if (!order) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [order, onClose]);

  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px] print:static print:block print:bg-transparent"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-drawer-title"
        onClick={(event) => event.stopPropagation()}
        className="flex h-full w-full max-w-lg flex-col border-l border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 print:max-w-none print:border-none print:shadow-none"
      >
        <header className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800 print:hidden">
          <div>
            <div className="flex items-center gap-2">
              <h2 id="order-drawer-title" className="text-base font-bold tracking-tight">
                {order.id}
              </h2>
              <StatusBadge status={order.orderStatus} />
            </div>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Placed on{' '}
              {formatDate(order.date, { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order details"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X size={18} />
          </button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          <section
            aria-label="Customer summary"
            className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                  <User size={15} className="text-slate-400" />
                  {order.customer}
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Mail size={14} className="text-slate-400" />
                  {order.email}
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <CreditCard size={14} className="text-slate-400" />
                  {order.paymentMethod}
                </div>
              </div>
              <StatusBadge status={order.paymentStatus} />
            </div>
          </section>

          <OrderFulfillmentStepper
            status={order.orderStatus}
            updating={updating}
            onAdvance={onStatusChange}
          />

          <OrderInvoicePreview order={order} />
        </div>
      </aside>
    </div>
  );
}
