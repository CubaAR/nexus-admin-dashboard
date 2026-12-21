import { Users } from 'lucide-react';
import { TableSortButton } from '../../../components/data-display/TableSortButton';
import { EmptyState } from '../../../components/ui/EmptyState';
import { MANAGEMENT_PAGE_SIZE } from '../../../shared/constants/management';
import { CustomerTableFooter } from './CustomerTableFooter';
import { CustomerTableRow } from './CustomerTableRow';

export function CustomerTable({
  customers,
  customerCount,
  filteredCount,
  page,
  pageCount,
  ordersFor,
  spendFor,
  onSort,
  onSelect,
  onToggleStatus,
  saving = false,
  onPage,
  onClear,
}) {
  return (
    <>
      <div className="overflow-x-auto border-t border-slate-200 dark:border-zinc-800">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
              <th className="py-2.5 pl-4 pr-3">
                <TableSortButton label="Customer" onClick={() => onSort('name')} />
              </th>
              <th className="py-2.5 px-3">ID</th>
              <th className="py-2.5 px-3">
                <TableSortButton label="Registration" onClick={() => onSort('registeredAt')} />
              </th>
              <th className="py-2.5 px-3 text-right">
                <TableSortButton label="Orders" onClick={() => onSort('orders')} />
              </th>
              <th className="py-2.5 px-3 text-right">
                <TableSortButton label="Lifetime spend" onClick={() => onSort('spend')} />
              </th>
              <th className="py-2.5 px-3 text-center">Status</th>
              <th className="w-24 py-2.5 pl-3 pr-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <CustomerTableRow
                key={customer.id}
                customer={customer}
                orderCount={ordersFor(customer).length}
                spend={spendFor(customer)}
                saving={saving}
                onSelect={onSelect}
                onToggleStatus={onToggleStatus}
              />
            ))}
          </tbody>
        </table>
        {customers.length === 0 && (
          <div className="p-4">
            <EmptyState
              variant={customerCount > 0 ? 'filtered' : 'first-use'}
              activeFilters={customerCount > 0}
              icon={Users}
              title={customerCount ? 'No customers found' : 'No customers yet'}
              description={
                customerCount
                  ? 'Try changing your search or filters.'
                  : 'Add your first customer to start tracking orders and lifetime spend.'
              }
              onClearFilters={customerCount > 0 ? onClear : undefined}
            />
          </div>
        )}
      </div>
      <CustomerTableFooter
        count={customers.length}
        filteredCount={filteredCount}
        page={page}
        pageSize={MANAGEMENT_PAGE_SIZE}
        pageCount={pageCount}
        onPage={onPage}
      />
    </>
  );
}
