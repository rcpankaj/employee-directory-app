import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../context/AuthContext';

// Wraps the pages that need a login. Not logged in? Go to /login instead.
function ProtectedRoute() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

export default ProtectedRoute;
