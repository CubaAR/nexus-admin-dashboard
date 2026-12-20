export function filterAndSortOrders(orders, query, status, sortKey, direction) {
  const normalizedQuery = query.trim().toLowerCase();
  return orders
    .filter((order) => {
      const matchesSearch =
        !normalizedQuery ||
        order.id.toLowerCase().includes(normalizedQuery) ||
        order.customer.toLowerCase().includes(normalizedQuery);
      const matchesStatus =
        status === 'All statuses' || order.paymentStatus === status || order.orderStatus === status;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const first = a[sortKey];
      const second = b[sortKey];
      const comparison =
        first instanceof Date && second instanceof Date
          ? first.getTime() - second.getTime()
          : typeof first === 'number' && typeof second === 'number'
            ? first - second
            : String(first).localeCompare(String(second));
      return direction === 'asc' ? comparison : -comparison;
    });
}
