import { useMemo } from 'react';
import { useWorkspaceResource } from '../../../shared/api/useWorkspaceResource';
import { LOW_STOCK_THRESHOLD } from '../../../shared/constants/management';
import { formatDate, toValidDate } from '../../../shared/utils/formatters';
import { useAuthStore } from '../../../store/useAuthStore';
import { useUiStore } from '../../../store/useUiStore';

function createNotices(orders, products, customers) {
  const newestOrder = [...orders].sort((a, b) => b.date.getTime() - a.date.getTime())[0];
  const newestShipped = orders
    .filter((order) => order.orderStatus === 'Shipped')
    .sort((a, b) => b.date.getTime() - a.date.getTime())[0];
  const lowStock = products
    .filter((product) => product.status === 'Active' && product.stock <= LOW_STOCK_THRESHOLD)
    .sort((a, b) => a.stock - b.stock)[0];
  const newestCustomer = [...customers].sort((a, b) =>
    b.registeredAt.localeCompare(a.registeredAt),
  )[0];
  const dateLabel = (date) => formatDate(date, { day: 'numeric', month: 'short', year: 'numeric' });
  return [
    ...(newestOrder
      ? [
          {
            id: `order-${newestOrder.id}`,
            kind: 'order',
            title: 'Most recent order',
            detail: `${newestOrder.customer} · ${newestOrder.id} · ${newestOrder.orderStatus}`,
            when: dateLabel(newestOrder.date),
          },
        ]
      : []),
    ...(lowStock
      ? [
          {
            id: `stock-${lowStock.id}`,
            kind: 'product',
            title: 'Low stock alert',
            detail: `${lowStock.name} · ${lowStock.stock} units remaining`,
            when: 'Current inventory',
          },
        ]
      : []),
    ...(newestCustomer
      ? [
          {
            id: `customer-${newestCustomer.id}`,
            kind: 'customer',
            title: 'Recently registered customer',
            detail: `${newestCustomer.name} · ${newestCustomer.email}`,
            when: dateLabel(new Date(`${newestCustomer.registeredAt}T00:00:00`)),
          },
        ]
      : []),
    ...(newestShipped
      ? [
          {
            id: `shipped-${newestShipped.id}`,
            kind: 'order',
            title: 'Order shipped',
            detail: `${newestShipped.customer} · ${newestShipped.id}`,
            when: dateLabel(
              toValidDate(
                newestShipped.statusHistory.find((event) => event.status === 'Shipped')?.at ??
                  newestShipped.statusHistory.find((event) => event.status === 'Shipped')
                    ?.timestamp ??
                  newestShipped.date,
              ),
            ),
          },
        ]
      : []),
  ];
}

export function useNotifications() {
  const notificationPrefs = useAuthStore((s) => s.preferences.notifications);
  const readIds = useUiStore((s) => s.readNotificationIds);
  const markRead = useUiStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useUiStore((s) => s.markAllNotificationsRead);
  const { items: orders } = useWorkspaceResource('orders');
  const { items: products } = useWorkspaceResource('products');
  const { items: customers } = useWorkspaceResource('customers');

  const anyTypeEnabled =
    notificationPrefs.orders || notificationPrefs.products || notificationPrefs.customers;

  const activeNotices = useMemo(
    () =>
      createNotices(orders, products, customers).filter(
        (notice) =>
          notificationPrefs[
            notice.kind === 'order'
              ? 'orders'
              : notice.kind === 'product'
                ? 'products'
                : 'customers'
          ],
      ),
    [orders, products, customers, notificationPrefs],
  );

  const unread = activeNotices.filter((notice) => !readIds.includes(notice.id)).length;

  return {
    activeNotices,
    anyTypeEnabled,
    readIds,
    unread,
    markRead,
    markAllRead: () => markAllNotificationsRead(activeNotices.map((notice) => notice.id)),
  };
}
