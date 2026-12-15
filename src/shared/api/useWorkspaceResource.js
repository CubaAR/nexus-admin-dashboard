import { useCallback, useEffect } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { useDashboardStore } from '../../store/useDashboardStore';

export function useWorkspaceResource(key) {
  const userId = useAuthStore((s) => s.session?.user?.id ?? null);
  const storeUserId = useDashboardStore((s) => s.userId);
  const resource = useDashboardStore((s) => s[key]);
  const ensureLoaded = useDashboardStore((s) => s.ensureLoaded);
  const reloadResource = useDashboardStore((s) => s.reloadResource);
  const syncUser = useDashboardStore((s) => s.syncUser);

  useEffect(() => {
    if (!userId) {
      syncUser(null);
      return;
    }
    void ensureLoaded(userId);
  }, [userId, ensureLoaded, syncUser]);

  const reload = useCallback(() => {
    if (!userId) return Promise.resolve([]);
    return reloadResource(key, userId);
  }, [key, userId, reloadResource]);

  const matchesUser = storeUserId === userId;

  return {
    items: matchesUser ? resource.items : [],
    loading: matchesUser ? resource.loading : Boolean(userId),
    error: matchesUser ? resource.error : '',
    initialized: matchesUser ? resource.initialized : false,
    reload,
  };
}
