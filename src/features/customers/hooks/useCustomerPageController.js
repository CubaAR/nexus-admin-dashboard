import { useState } from 'react';
import { useDelayedFlag } from '../../../shared/hooks/useDelayedFlag';
import { useUiStore } from '../../../store/useUiStore';
import { useCustomerDirectory } from './useCustomerDirectory';
import { useCustomers } from './useCustomers';

export function useCustomerPageController() {
  const { customers, loading, error, saving, reload, addCustomer, toggleStatus } = useCustomers();
  const showSkeleton = useDelayedFlag(loading && !customers.length);
  const notify = useUiStore((s) => s.notify);
  const [formOpen, setFormOpen] = useState(false);

  async function handleToggleStatus(customer) {
    if (saving) return { ok: false, error: 'A customer update is already in progress.' };
    const result = await toggleStatus(customer);
    if (!result.ok) {
      notify(result.error || 'Could not update customer status.', 'error');
      return result;
    }
    notify(`${customer.name} marked ${result.status}.`);
    return result;
  }

  async function handleCreateCustomer(customer) {
    const result = await addCustomer(customer);
    if (!result.ok) {
      notify(result.error || 'Could not add customer.', 'error');
      return result;
    }
    notify(`${result.data.name} added to customers.`);
    return result;
  }

  const directory = useCustomerDirectory(customers, handleToggleStatus);
  const selectedCustomer =
    customers.find((customer) => customer.id === directory.selected?.id) ?? null;
  const selectedOrders = selectedCustomer ? directory.getOrders(selectedCustomer) : [];

  return {
    customers,
    loading,
    error,
    saving,
    reload,
    showSkeleton,
    formOpen,
    setFormOpen,
    directory,
    selectedCustomer,
    selectedOrders,
    handleToggleStatus,
    handleCreateCustomer,
  };
}
