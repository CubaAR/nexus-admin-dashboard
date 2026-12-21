import { Eye } from 'lucide-react';
import { EmptyState } from '../../../components/ui/EmptyState';
import { getOrdersPageCount, paginateOrders } from '../utils/orderManagement';
import { OrdersTableHeader } from './OrdersTableHeader';
import { OrdersTablePagination } from './OrdersTablePagination';
import { OrdersTableRow } from './OrdersTableRow';

export function OrdersTable({
  orders,
  totalCount = orders.length,
  sort,
  page,
  pageSize,
  selectedIds = new Set(),
  onToggleSelect,
  onToggleSelectAll,
  onSort,
  onPageChange,
  onOpen,
  onClear,
}) {
  const pageCount = getOrdersPageCount(orders.length, pageSize);
  const pageOrders = paginateOrders(orders, page, pageSize);
  const allOnPageSelected = pageOrders.length > 0 && pageOrders.every((o) => selectedIds.has(o.id));

  return (
    <section
      className="overflow-hidden border-t border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
      aria-label="Orders list"
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <OrdersTableHeader
            allSelected={allOnPageSelected}
            hasRows={pageOrders.length > 0}
            onToggleSelectAll={() => onToggleSelectAll?.(pageOrders)}
            onSort={onSort}
            sort={sort}
          />
          <tbody>
            {pageOrders.map((order) => (
              <OrdersTableRow
                key={order.id}
                order={order}
                checked={selectedIds.has(order.id)}
                onToggleSelect={onToggleSelect}
                onOpen={onOpen}
              />
            ))}
          </tbody>
        </table>
      </div>
      {orders.length === 0 ? (
        <div className="p-4">
          <EmptyState
            variant={totalCount > 0 ? 'filtered' : 'first-use'}
            activeFilters={totalCount > 0}
            icon={Eye}
            title={totalCount ? 'No orders match these filters' : 'No orders yet'}
            description={
              totalCount
                ? 'Try a different search or clear the filters to see all orders.'
                : 'Create your first order to track fulfillment and live store analytics.'
            }
            onClearFilters={totalCount > 0 ? onClear : undefined}
          />
        </div>
      ) : (
        <OrdersTablePagination
          total={orders.length}
          page={page}
          pageSize={pageSize}
          pageCount={pageCount}
          onPageChange={onPageChange}
        />
      )}
    </section>
  );
}
