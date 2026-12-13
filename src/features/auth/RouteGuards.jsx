import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './authContext';

function AuthLoading() {
  return (
    <div className="auth-loading" role="status" aria-live="polite">
      Checking your session…
    </div>
  );
}

function isRecoverySession(session) {
  return Boolean(session?.isRecovery || session?.user?.id === 'recovery-session');
}

export function RequireAuth({ children }) {
  const { session, loading } = useAuth();
  const location = useLocation();
  if (loading) return <AuthLoading />;
  if (!session) return <Navigate to="/sign-in" replace state={{ from: location }} />;
  if (isRecoverySession(session)) return <Navigate to="/reset-password" replace />;
  return children;
}

export function PublicOnly({ children }) {
  const { session, loading } = useAuth();
  if (loading) return <AuthLoading />;
  if (session && !isRecoverySession(session)) return <Navigate to="/overview" replace />;
  return children;
}
