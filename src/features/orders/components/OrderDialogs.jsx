import { OrderDetailDrawer } from './OrderDetailDrawer';
import { OrderFormDialog } from './OrderFormDialog';
import { OrdersBulkBar } from './OrdersBulkBar';

export function OrderDialogs({
  bulk,
  createOpen,
  customers,
  products,
  creating,
  selectedOrder,
  updatingId,
  onCloseCreate,
  onCreateOrder,
  onCloseDetail,
  onChangeStatus,
}) {
  return (
    <>
      <OrdersBulkBar
        count={bulk.selectedIds.size}
        busy={bulk.busy}
        onClear={bulk.clearSelection}
        onMarkShipped={() => void bulk.markShipped()}
        onExport={bulk.exportSelected}
        onDelete={bulk.deleteSelected}
      />
      <OrderFormDialog
        open={createOpen}
        customers={customers}
        products={products}
        submitting={creating}
        onClose={onCloseCreate}
        onCreate={onCreateOrder}
      />
      <OrderDetailDrawer
        order={selectedOrder}
        updating={Boolean(selectedOrder && updatingId === selectedOrder.id)}
        onClose={onCloseDetail}
        onStatusChange={(status) => void onChangeStatus(status)}
      />
    </>
  );
}
