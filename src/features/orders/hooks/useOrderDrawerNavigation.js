import { useCallback, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function isEditableTarget(target) {
  if (!target) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(target.isContentEditable)
  );
}

export function useOrderDrawerUrl() {
  const { id: routeId } = useParams();
  const navigate = useNavigate();
  const selectedOrderId = routeId ? decodeURIComponent(routeId) : null;

  const openOrder = useCallback((id) => navigate(`/orders/${encodeURIComponent(id)}`), [navigate]);
  const closeOrder = useCallback(() => navigate('/orders'), [navigate]);

  return { selectedOrderId, openOrder, closeOrder };
}

export function useOrderDrawerStepping({ orders, selectedOrderId, isDrawerOpen }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isDrawerOpen || !selectedOrderId || !orders.length) return undefined;

    function handleKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      const key = event.key.toLowerCase();
      if (key !== 'j' && key !== 'k') return;

      const idx = orders.findIndex((order) => order.id === selectedOrderId);
      if (idx === -1) return;
      const nextIdx = key === 'j' ? idx + 1 : idx - 1;
      if (nextIdx < 0 || nextIdx >= orders.length) return;

      event.preventDefault();
      navigate(`/orders/${encodeURIComponent(orders[nextIdx].id)}`, { replace: true });
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, selectedOrderId, orders, navigate]);
}
