import { Download, Trash2, Truck } from 'lucide-react';
import { BulkActionBar } from '../../../components/ui/BulkActionBar';
import { Can } from '../../../components/ui/Can';

export function OrdersBulkBar({ count, busy, onClear, onMarkShipped, onExport, onDelete }) {
  return (
    <BulkActionBar count={count} onClear={onClear}>
      <Can perform="write">
        <button
          type="button"
          disabled={busy}
          onClick={onMarkShipped}
          className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          <Truck size={13} />
          Mark Shipped
        </button>
      </Can>
      <button
        type="button"
        onClick={onExport}
        className="inline-flex items-center gap-1.5 rounded-full bg-slate-700 px-3 py-1 text-xs font-semibold text-slate-100 transition hover:bg-slate-600"
      >
        <Download size={13} />
        Export Selected CSV
      </button>
      <Can perform="delete">
        <button
          type="button"
          disabled={busy}
          onClick={onDelete}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-rose-500 disabled:opacity-50"
        >
          <Trash2 size={13} />
          Delete
        </button>
      </Can>
    </BulkActionBar>
  );
}
