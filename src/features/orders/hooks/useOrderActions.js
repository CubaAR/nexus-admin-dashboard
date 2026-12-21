import { downloadOrdersCsv } from '../utils/orderManagement';

export function useOrderActions({
  addOrder,
  filteredOrders,
  notify,
  selectedOrder,
  setPage,
  updateStatus,
}) {
  async function handleCreateOrder(order) {
    const result = await addOrder(order);
    if (!result.ok) {
      notify(result.error || 'Could not create order.', 'error');
      return result;
    }
    setPage(0);
    notify(`${result.data.id} created.`);
    return result;
  }

  async function changeStatus(nextStatus) {
    if (!selectedOrder) return;
    const result = await updateStatus(selectedOrder.id, nextStatus);
    if (!result.saved) {
      notify(result.error || 'That order status change is not allowed.', 'error');
      return;
    }
    setPage(0);
    notify(`${selectedOrder.id} updated to ${nextStatus}.`);
  }

  function exportFilteredOrders() {
    try {
      downloadOrdersCsv(filteredOrders);
      const count = filteredOrders.length;
      notify(`Exported ${count} order${count === 1 ? '' : 's'} to CSV.`);
    } catch {
      notify('The CSV export could not be downloaded. Please try again.', 'error');
    }
  }

  return { handleCreateOrder, changeStatus, exportFilteredOrders };
}
