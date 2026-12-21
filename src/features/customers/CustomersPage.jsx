import { TablePageSkeleton } from '../../components/ui/RouteSkeletons';
import { CustomerDetailsDialog } from './components/CustomerDetailsDialog';
import { CustomerDirectorySection } from './components/CustomerDirectorySection';
import { CustomerFormDialog } from './components/CustomerFormDialog';
import { CustomerInsights } from './components/CustomerInsights';
import { useCustomerPageController } from './hooks/useCustomerPageController';

const CUSTOMER_COLS = ['Customer', 'Email', 'Orders', 'Total Spent', 'Status', 'Joined'];

export function CustomersPage() {
  const c = useCustomerPageController();

  return (
    <div className="management-page customer-directory-page">
      <header className="orders-page-heading">
        <div>
          <div className="page-eyebrow">
            YOUR WORKSPACE <span className="eyebrow-dot">•</span> MANAGEMENT
          </div>
          <h1>Customers</h1>
          <p>Understand your customers and their purchase history.</p>
        </div>
        <span className="orders-live-label">
          <i />
          Supabase database
        </span>
      </header>
      {c.showSkeleton ? (
        <TablePageSkeleton columns={CUSTOMER_COLS} rows={6} withAvatar showToolbar />
      ) : c.loading && !c.customers.length ? null : (
        <>
          <CustomerInsights
            total={c.customers.length}
            active={c.directory.active}
            newCount={c.directory.newCount}
            spend={c.directory.spend}
            activeShare={c.directory.activeShare}
          />
          <CustomerDirectorySection
            customers={c.customers}
            directory={c.directory}
            loading={c.loading}
            error={c.error}
            saving={c.saving}
            showSkeleton={c.showSkeleton}
            onOpenCreate={() => c.setFormOpen(true)}
            onReload={() => void c.reload()}
            onToggleStatus={(customer) => void c.handleToggleStatus(customer)}
          />
        </>
      )}
      <CustomerFormDialog
        open={c.formOpen}
        customers={c.customers}
        submitting={c.saving}
        onClose={() => c.setFormOpen(false)}
        onCreate={c.handleCreateCustomer}
      />
      <CustomerDetailsDialog
        customer={c.selectedCustomer}
        orders={c.selectedOrders}
        total={c.selectedCustomer ? c.directory.getSpend(c.selectedCustomer) : 0}
        onClose={() => c.directory.setSelected(null)}
      />
    </div>
  );
}
