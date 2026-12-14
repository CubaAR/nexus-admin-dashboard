import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ShoppingCart, Users } from 'lucide-react';
import { useWorkspaceResource } from '../../../shared/api/useWorkspaceResource';
import { useDashboardStore } from '../../../store/useDashboardStore';
import { useUiStore } from '../../../store/useUiStore';

const GROUPS = ['Product', 'Customer', 'Order'];

export function useWorkspaceSearch() {
  const navigate = useNavigate();
  const { items: allProducts } = useWorkspaceResource('products');
  const { items: allCustomers } = useWorkspaceResource('customers');
  const { items: allOrders } = useWorkspaceResource('orders');
  const query = useDashboardStore((s) => s.globalSearchQuery);
  const setQuery = useDashboardStore((s) => s.setGlobalSearchQuery);
  const clearGlobalSearch = useDashboardStore((s) => s.clearGlobalSearch);
  const closeHeaderMenu = useUiStore((s) => s.closeHeaderMenu);
  const [debounced, setDebounced] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query.trim().toLowerCase()), 220);
    return () => window.clearTimeout(timer);
  }, [query]);
  useEffect(() => setActiveIndex(0), [debounced]);

  const results = useMemo(() => {
    if (!debounced) return [];
    const products = allProducts
      .filter((item) => `${item.name} ${item.sku}`.toLowerCase().includes(debounced))
      .slice(0, 5)
      .map((item) => ({
        id: item.id,
        kind: 'Product',
        label: item.name,
        detail: `${item.sku} · ${item.category}`,
        path: `/products?q=${encodeURIComponent(item.name)}`,
        icon: Package,
      }));
    const customers = allCustomers
      .filter((item) => `${item.name} ${item.email} ${item.id}`.toLowerCase().includes(debounced))
      .slice(0, 5)
      .map((item) => ({
        id: item.id,
        kind: 'Customer',
        label: item.name,
        detail: `${item.email} · ${item.id}`,
        path: `/customers?q=${encodeURIComponent(item.name)}`,
        icon: Users,
      }));
    const orders = allOrders
      .filter((item) =>
        `${item.id} ${item.customer} ${item.email}`.toLowerCase().includes(debounced),
      )
      .slice(0, 5)
      .map((item) => ({
        id: item.id,
        kind: 'Order',
        label: item.id,
        detail: `${item.customer} · ${item.orderStatus}`,
        path: `/orders?q=${encodeURIComponent(item.id)}`,
        icon: ShoppingCart,
      }));
    return [...products, ...customers, ...orders];
  }, [debounced, allProducts, allCustomers, allOrders]);

  function selectResult(result) {
    closeHeaderMenu();
    clearGlobalSearch();
    setDebounced('');
    navigate(result.path);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault();
      selectResult(results[activeIndex]);
    }
  }

  return {
    query,
    setQuery,
    debounced,
    activeIndex,
    setActiveIndex,
    results,
    groups: GROUPS,
    selectResult,
    handleKeyDown,
    clear: () => {
      clearGlobalSearch();
      setDebounced('');
    },
  };
}
