import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { ErrorBoundary } from './ErrorBoundary';
import { router } from './router';

export function AppRouter() {
  useEffect(() => useAuthStore.getState().initializeAuth(), []);

  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}
