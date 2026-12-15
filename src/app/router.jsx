import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { AuthPage } from '../features/auth/AuthPage';
import { PublicOnly, RequireAuth } from '../features/auth/RouteGuards';
import { routeItems } from '../features/navigation/navigation';
import { RouteErrorFallback } from './ErrorBoundary';
import { renderLazyRoute } from './routeConfig';
import { NotFoundPage } from './routeViews';

const PUBLIC_AUTH_MODES = ['sign-in', 'sign-up', 'forgot-password'];

export const router = createBrowserRouter([
  ...PUBLIC_AUTH_MODES.map((mode) => ({
    path: `/${mode}`,
    errorElement: <RouteErrorFallback />,
    element: (
      <PublicOnly>
        <AuthPage mode={mode} />
      </PublicOnly>
    ),
  })),
  {
    path: '/reset-password',
    errorElement: <RouteErrorFallback />,
    element: <AuthPage mode="reset-password" />,
  },
  {
    path: '/',
    errorElement: <RouteErrorFallback />,
    element: (
      <RequireAuth>
        <AppShell />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Navigate to="/overview" replace /> },
      ...routeItems.map((item) => ({
        path: item.path.replace(/^\//, ''),
        element: renderLazyRoute(item.path),
      })),
      { path: 'orders/:id', element: renderLazyRoute('/orders') },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
