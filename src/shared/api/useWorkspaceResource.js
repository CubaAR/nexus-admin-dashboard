import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { useAuth } from '../../features/auth/authContext';
import {
  ensureWorkspaceLoaded,
  getWorkspaceSnapshot,
  reloadWorkspaceResource,
  subscribeWorkspace,
  syncWorkspaceUser,
} from './workspaceStore';

export function useWorkspaceResource(key) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const snapshot = useSyncExternalStore(subscribeWorkspace, getWorkspaceSnapshot);

  useEffect(() => {
    if (!userId) {
      syncWorkspaceUser(null);
      return;
    }
    void ensureWorkspaceLoaded(userId);
  }, [userId]);

  const reload = useCallback(() => {
    if (!userId) return Promise.resolve([]);
    return reloadWorkspaceResource(key, userId);
  }, [key, userId]);

  const resource = snapshot[key];
  const matchesUser = snapshot.userId === userId;

  return {
    items: matchesUser ? resource.items : [],
    loading: matchesUser ? resource.loading : Boolean(userId),
    error: matchesUser ? resource.error : '',
    initialized: matchesUser ? resource.initialized : false,
    reload,
  };
}
