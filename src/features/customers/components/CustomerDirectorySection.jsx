import { Plus } from 'lucide-react';
import { TablePageSkeleton } from '../../../components/ui/RouteSkeletons';
import { CustomerTable } from './CustomerTable';
import { CustomerToolbar } from './CustomerToolbar';

const CUSTOMER_COLUMNS = ['Customer', 'Email', 'Orders', 'Total Spent', 'Status', 'Joined'];

export function CustomerDirectorySection({
  customers,
  directory,
  loading,
  error,
  saving,
  showSkeleton,
  onOpenCreate,
  onReload,
  onToggleStatus,
}) {
  return (
    <section className="orders-management-panel">
      <div className="orders-panel-heading product-panel-heading">
        <div>
          <h2>Customer directory</h2>
          <p>{directory.rows.length} customers match your filters</p>
        </div>
        <button
          type="button"
          className="orders-export-button"
          disabled={loading}
          onClick={onOpenCreate}
        >
          <Plus size={15} />
          Add customer
        </button>
      </div>
      <CustomerToolbar
        search={directory.search}
        status={directory.status}
        since={directory.since}
        onSearch={directory.setSearch}
        onStatus={directory.setStatus}
        onSince={directory.setSince}
        onClear={directory.clear}
      />
      {error && (
        <div className="auth-alert auth-alert-error" role="alert">
          <span>{error} </span>
          <button type="button" className="orders-clear-button" onClick={onReload}>
            Retry
          </button>
        </div>
      )}
      {showSkeleton ? (
        <TablePageSkeleton columns={CUSTOMER_COLUMNS} rows={6} withAvatar />
      ) : loading && !customers.length ? null : (
        <CustomerTable
          customers={directory.visible}
          customerCount={customers.length}
          filteredCount={directory.rows.length}
          page={directory.page}
          pageCount={directory.pageCount}
          ordersFor={directory.getOrders}
          spendFor={directory.getSpend}
          onSort={directory.changeSort}
          onSelect={directory.setSelected}
          onToggleStatus={onToggleStatus}
          saving={saving}
          onPage={directory.setPage}
          onClear={directory.clear}
        />
      )}
    </section>
  );
}
