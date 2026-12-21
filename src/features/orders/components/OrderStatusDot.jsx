const STATUS_DOT_COLOR = {
  Paid: 'bg-emerald-500',
  Delivered: 'bg-emerald-500',
  Completed: 'bg-emerald-500',
  Pending: 'bg-amber-500',
  Processing: 'bg-amber-500',
  Partial: 'bg-amber-500',
  Shipped: 'bg-indigo-500',
  Authorized: 'bg-indigo-500',
  Failed: 'bg-rose-500',
  Cancelled: 'bg-rose-500',
  Refunded: 'bg-slate-400 dark:bg-zinc-500',
  Unpaid: 'bg-slate-400 dark:bg-zinc-500',
};

export function OrderStatusDot({ status }) {
  const dotClass = STATUS_DOT_COLOR[status] || 'bg-slate-400 dark:bg-zinc-500';
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-zinc-200">
      <span className={`size-1.5 shrink-0 rounded-full ${dotClass}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
