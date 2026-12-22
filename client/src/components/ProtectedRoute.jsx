import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Loading = () => <p className="p-8 text-center text-muted">Loading…</p>;

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Loading />;
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}

export function PublicOnlyRoute() {
  const { user, loading } = useAuth();
  const { state } = useLocation();
  if (loading) return <Loading />;
  return user ? <Navigate to={state?.from?.pathname || '/'} replace /> : <Outlet />;
}
