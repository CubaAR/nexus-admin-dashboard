import { useEffect, useRef, useState } from 'react';

export function useDelayedFlag(isLoading, { delay = 150, minVisible = 300 } = {}) {
  const [visible, setVisible] = useState(false);
  const shownAtRef = useRef(0);

  useEffect(() => {
    if (isLoading) {
      if (visible) return undefined;
      const timer = setTimeout(() => {
        shownAtRef.current = Date.now();
        setVisible(true);
      }, delay);
      return () => clearTimeout(timer);
    }

    if (!visible) return undefined;
    const elapsed = Date.now() - shownAtRef.current;
    const remaining = Math.max(0, minVisible - elapsed);
    const timer = setTimeout(() => {
      setVisible(false);
    }, remaining);
    return () => clearTimeout(timer);
  }, [isLoading, visible, delay, minVisible]);

  return visible;
}
