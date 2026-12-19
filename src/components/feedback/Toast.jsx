import { useEffect } from 'react';
import { CheckCircle2, X, XCircle } from 'lucide-react';
export function Toast({ toast, onDismiss }) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, 4200);
    return () => window.clearTimeout(timer);
  }, [toast.id, onDismiss]);
  const Icon = toast.kind === 'success' ? CheckCircle2 : XCircle;
  return (
    <div
      className={`orders-toast toast-${toast.kind}`}
      role={toast.kind === 'error' ? 'alert' : 'status'}
    >
      <Icon size={17} />
      <span>{toast.message}</span>
      <button aria-label="Dismiss notification" onClick={onDismiss}>
        <X size={15} />
      </button>
    </div>
  );
}
