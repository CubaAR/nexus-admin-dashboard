export function indexOrdersByCustomer(customers, orders) {
  const byDbId = new Map();
  const byEmail = new Map();
  for (const customer of customers) {
    if (customer.dbId) byDbId.set(customer.dbId, customer);
    byEmail.set(customer.email.toLowerCase(), customer);
  }

  const index = new Map();
  for (const order of orders) {
    const matchedCustomer =
      (order.customerId ? byDbId.get(order.customerId) : undefined) ??
      byEmail.get(order.email.toLowerCase());
    if (!matchedCustomer) continue;
    const key = matchedCustomer.email.toLowerCase();
    const customerData = index.get(key) ?? { orders: [], total: 0 };
    customerData.orders.push(order);
    customerData.total += order.amount;
    index.set(key, customerData);
  }
  return index;
}

export function filterAndSortCustomers(
  customers,
  orderData,
  search,
  status,
  since,
  sort,
  now = Date.now(),
) {
  const query = search.trim().toLowerCase();
  const cutoff = since === 'all' ? 0 : now - Number(since) * 86400000;
  return customers
    .filter((customer) => {
      const registeredAt = new Date(`${customer.registeredAt}T00:00:00`).getTime();
      return (
        (!query ||
          `${customer.id} ${customer.name} ${customer.email}`.toLowerCase().includes(query)) &&
        (status === 'All statuses' || status === customer.status) &&
        registeredAt >= cutoff
      );
    })
    .sort((first, second) => {
      const value = (customer) =>
        sort.key === 'name'
          ? customer.name.toLowerCase()
          : sort.key === 'registeredAt'
            ? customer.registeredAt
            : sort.key === 'orders'
              ? (orderData.get(customer.email.toLowerCase())?.orders.length ?? 0)
              : (orderData.get(customer.email.toLowerCase())?.total ?? 0);
      const firstValue = value(first);
      const secondValue = value(second);
      const comparison = firstValue > secondValue ? 1 : firstValue < secondValue ? -1 : 0;
      return sort.desc ? -comparison : comparison;
    });
}

export function customerNewInLastDays(customer, days, now = Date.now()) {
  return now - new Date(`${customer.registeredAt}T00:00:00`).getTime() <= days * 86400000;
}
