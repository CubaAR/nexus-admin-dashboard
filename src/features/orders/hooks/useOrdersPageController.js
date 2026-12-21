import { useMemo, useRef, useState } from 'react';
import { MANAGEMENT_PAGE_SIZE } from '../../../shared/constants/management';
import { useDelayedFlag } from '../../../shared/hooks/useDelayedFlag';
import { useTableKeyboardNavigation } from '../../../shared/hooks/useTableKeyboardNavigation';
import { useUiStore } from '../../../store/useUiStore';
import { useCustomers } from '../../customers/hooks/useCustomers';
import { useProducts } from '../../products/hooks/useProducts';
import { useOrderActions } from './useOrderActions';
import { useOrderBulkActions } from './useOrderBulkActions';
import { useOrderDrawerStepping, useOrderDrawerUrl } from './useOrderDrawerNavigation';
import { useOrderManagement } from './useOrderManagement';
import { useOrders } from './useOrders';

export function useOrdersPageController() {
  const { orders, loading, error, updatingId, creating, reload, addOrder, updateStatus } =
    useOrders();
  const { customers } = useCustomers();
  const { products } = useProducts();
  const notify = useUiStore((s) => s.notify);
  const [createOpen, setCreateOpen] = useState(false);
  const tableRef = useRef(null);
  const { selectedOrderId, openOrder, closeOrder } = useOrderDrawerUrl();
  const bulk = useOrderBulkActions({
    orders,
    updateStatus,
    notify,
    onSelectDeleted: (ids) => selectedOrderId && ids.includes(selectedOrderId) && closeOrder(),
  });
  const visibleOrders = useMemo(
    () => orders.filter((o) => !bulk.deletedIds.has(o.id)),
    [orders, bulk.deletedIds],
  );
  const showSkeleton = useDelayedFlag(loading && !visibleOrders.length);
  const management = useOrderManagement(visibleOrders);
  const selectedOrder = visibleOrders.find((o) => o.id === selectedOrderId) ?? null;
  const pageOrders = useMemo(
    () =>
      management.filteredOrders.slice(
        management.page * MANAGEMENT_PAGE_SIZE,
        (management.page + 1) * MANAGEMENT_PAGE_SIZE,
      ),
    [management.filteredOrders, management.page],
  );
  useOrderDrawerStepping({
    orders: management.filteredOrders.length ? management.filteredOrders : visibleOrders,
    selectedOrderId,
    isDrawerOpen: Boolean(selectedOrder) && !createOpen,
  });
  useTableKeyboardNavigation({
    items: pageOrders,
    containerRef: tableRef,
    isModalOpen: createOpen || Boolean(selectedOrder),
    onOpenItem: (o) => openOrder(o.id),
    onCloseModal: () => (createOpen ? setCreateOpen(false) : closeOrder()),
  });
  const actions = useOrderActions({
    addOrder,
    filteredOrders: management.filteredOrders,
    notify,
    selectedOrder,
    setPage: management.setPage,
    updateStatus,
  });

  return {
    loading,
    error,
    updatingId,
    creating,
    reload,
    customers,
    products,
    createOpen,
    setCreateOpen,
    tableRef,
    openOrder,
    closeOrder,
    bulk,
    visibleOrders,
    showSkeleton,
    management,
    selectedOrder,
    actions,
  };
}
