import { ManagementHeader } from '../../components/ui/ManagementHeader';
import { TablePageSkeleton } from '../../components/ui/RouteSkeletons';
import { OrderDialogs } from './components/OrderDialogs';
import { OrdersPanel } from './components/OrdersPanel';
import { OrdersSummary } from './components/OrdersSummary';
import { useOrdersPageController } from './hooks/useOrdersPageController';

const ORDER_COLS = ['Order ID', 'Customer', 'Date', 'Total', 'Payment', 'Status'];

export function OrdersPage() {
  const c = useOrdersPageController();

  return (
    <div className="space-y-6">
      <ManagementHeader
        title="Orders"
        subtitle="Track, review, and manage every order from one place."
      />
      {c.showSkeleton ? (
        <TablePageSkeleton columns={ORDER_COLS} rows={6} showToolbar />
      ) : c.loading && !c.visibleOrders.length ? null : (
        <>
          <OrdersSummary values={c.management.summary} />
          <OrdersPanel
            bulk={c.bulk}
            error={c.error}
            loading={c.loading}
            management={c.management}
            onCreateOpen={() => c.setCreateOpen(true)}
            onExport={c.actions.exportFilteredOrders}
            onOpenOrder={c.openOrder}
            onReload={() => void c.reload()}
            showSkeleton={c.showSkeleton}
            tableRef={c.tableRef}
            visibleCount={c.visibleOrders.length}
          />
        </>
      )}
      <OrderDialogs
        bulk={c.bulk}
        createOpen={c.createOpen}
        customers={c.customers}
        products={c.products}
        creating={c.creating}
        selectedOrder={c.selectedOrder}
        updatingId={c.updatingId}
        onCloseCreate={() => c.setCreateOpen(false)}
        onCreateOrder={c.actions.handleCreateOrder}
        onCloseDetail={c.closeOrder}
        onChangeStatus={c.actions.changeStatus}
      />
    </div>
  );
}
