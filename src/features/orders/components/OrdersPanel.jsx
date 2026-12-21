import { Plus } from 'lucide-react';
import { Can } from '../../../components/ui/Can';
import { EmptyState } from '../../../components/ui/EmptyState';
import { TablePageSkeleton } from '../../../components/ui/RouteSkeletons';
import { MANAGEMENT_PAGE_SIZE } from '../../../shared/constants/management';
import { OrdersTable } from './OrdersTable';
import { OrdersToolbar } from './OrdersToolbar';

const ORDER_COLUMNS = ['Order ID', 'Customer', 'Date', 'Payment', 'Status', 'Total', 'Actions'];

export function OrdersPanel({
  bulk,
  error,
  loading,
  management,
  onCreateOpen,
  onExport,
  onOpenOrder,
  onReload,
  showSkeleton,
  tableRef,
  visibleCount,
}) {
  return (
    <section
      className="orders-management-panel transition-all duration-200 hover:border-indigo-300/80 dark:hover:border-indigo-500/40 hover:shadow-sm"
      aria-label="Orders management"
    >
      <div className="orders-panel-heading product-panel-heading">
        <div>
          <h2>All orders</h2>
          <p>{management.filteredOrders.length} orders match your current filters</p>
        </div>
        <Can perform="write">
          <button
            type="button"
            className="orders-export-button transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
            disabled={loading}
            onClick={onCreateOpen}
          >
            <Plus size={15} /> Create order
          </button>
        </Can>
      </div>
      <OrdersToolbar
        filters={management.filters}
        onChange={management.changeFilters}
        onClear={management.clearFilters}
        onExport={onExport}
      />
      {error && visibleCount > 0 && (
        <div className="auth-alert auth-alert-error" role="alert">
          <span>{error} </span>
          <button
            type="button"
            className="orders-clear-button transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
            onClick={onReload}
          >
            Retry
          </button>
        </div>
      )}
      {showSkeleton ? (
        <TablePageSkeleton columns={ORDER_COLUMNS} rows={6} />
      ) : error && !visibleCount ? (
        <EmptyState
          variant="error"
          title="Could not load orders"
          description={error}
          actionLabel="Retry"
          onAction={onReload}
        />
      ) : loading && !visibleCount ? null : (
        <div ref={tableRef}>
          <OrdersTable
            orders={management.filteredOrders}
            totalCount={visibleCount}
            sort={management.sort}
            page={management.page}
            pageSize={MANAGEMENT_PAGE_SIZE}
            selectedIds={bulk.selectedIds}
            onToggleSelect={bulk.toggleSelect}
            onToggleSelectAll={bulk.toggleSelectAll}
            onSort={management.changeSort}
            onPageChange={management.setPage}
            onOpen={onOpenOrder}
            onClear={management.clearFilters}
          />
        </div>
      )}
    </section>
  );
}
