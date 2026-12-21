import { useCallback, useState } from 'react';
import { useWorkspaceResource } from '../../../shared/api/useWorkspaceResource';
import { useDashboardStore } from '../../../store/useDashboardStore';

function getErrorMessage(error, fallback) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function useCustomers() {
  const { items: customers, loading, error, reload } = useWorkspaceResource('customers');
  const createCustomerInStore = useDashboardStore((s) => s.createCustomer);
  const updateCustomerStatusInStore = useDashboardStore((s) => s.updateCustomerStatus);
  const [saving, setSaving] = useState(false);

  const addCustomer = useCallback(
    async (customer) => {
      setSaving(true);
      try {
        const created = await createCustomerInStore(customer);
        return { ok: true, data: created };
      } catch (err) {
        return { ok: false, error: getErrorMessage(err, 'Could not add customer.') };
      } finally {
        setSaving(false);
      }
    },
    [createCustomerInStore],
  );

  const toggleStatus = useCallback(
    async (customer) => {
      const nextStatus = customer.status === 'Active' ? 'Inactive' : 'Active';
      setSaving(true);
      try {
        await updateCustomerStatusInStore(customer, nextStatus);
        return { ok: true, status: nextStatus };
      } catch (err) {
        return {
          ok: false,
          error: getErrorMessage(err, 'Could not update customer status.'),
        };
      } finally {
        setSaving(false);
      }
    },
    [updateCustomerStatusInStore],
  );

  return { customers, loading, error, saving, reload, addCustomer, toggleStatus };
}
