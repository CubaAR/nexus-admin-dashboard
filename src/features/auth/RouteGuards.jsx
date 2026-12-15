import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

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
  const session = useAuthStore((s) => s.session);
  const loading = useAuthStore((s) => s.loading);
  const location = useLocation();
  if (loading) return <AuthLoading />;
  if (!session) return <Navigate to="/sign-in" replace state={{ from: location }} />;
  if (isRecoverySession(session)) return <Navigate to="/reset-password" replace />;
  return children;
}

export function PublicOnly({ children }) {
  const session = useAuthStore((s) => s.session);
  const loading = useAuthStore((s) => s.loading);
  if (loading) return <AuthLoading />;
  if (session && !isRecoverySession(session)) return <Navigate to="/overview" replace />;
  return children;
}
