import { useCallback, useState } from 'react';
import { useWorkspaceResource } from '../../../shared/api/useWorkspaceResource';
import { useDashboardStore } from '../../../store/useDashboardStore';
import { createOrderStatusEvent, getAllowedTransitions } from '../utils/orderManagement';

function getErrorMessage(error, fallback) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function useOrders() {
  const { items: orders, loading, error, reload } = useWorkspaceResource('orders');
  const createOrderInStore = useDashboardStore((s) => s.createOrder);
  const updateOrderStatusInStore = useDashboardStore((s) => s.updateOrderStatus);
  const [updatingId, setUpdatingId] = useState(null);
  const [creating, setCreating] = useState(false);

  const addOrder = useCallback(
    async (order) => {
      setCreating(true);
      try {
        const created = await createOrderInStore(order);
        return { ok: true, data: created };
      } catch (err) {
        return { ok: false, error: getErrorMessage(err, 'Could not create order.') };
      } finally {
        setCreating(false);
      }
    },
    [createOrderInStore],
  );

  const updateStatus = useCallback(
    async (orderId, nextStatus) => {
      const current = orders.find((order) => order.id === orderId || order.dbId === orderId);
      if (!current) {
        return {
          updated: false,
          saved: false,
          error: 'Order could not be found.',
        };
      }
      if (updatingId === current.id) {
        return {
          updated: false,
          saved: false,
          error: 'An order status update is already in progress.',
        };
      }
      if (!getAllowedTransitions(current.orderStatus).includes(nextStatus)) {
        return {
          updated: false,
          saved: false,
          error: 'That order status change is not allowed.',
        };
      }
      const nextHistory = [...current.statusHistory, createOrderStatusEvent(nextStatus)];
      setUpdatingId(current.id);
      try {
        await updateOrderStatusInStore(current, nextStatus, nextHistory);
        return { updated: true, saved: true };
      } catch (err) {
        return {
          updated: false,
          saved: false,
          error: getErrorMessage(err, 'Could not update order status.'),
        };
      } finally {
        setUpdatingId(null);
      }
    },
    [orders, updatingId, updateOrderStatusInStore],
  );

  return { orders, loading, error, updatingId, creating, reload, addOrder, updateStatus };
}
