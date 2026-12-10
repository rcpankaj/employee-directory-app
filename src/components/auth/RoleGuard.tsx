import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import type { Role } from '../../types/auth';

interface RoleGuardProps {
  allowed: Role[];
}

// Wraps pages that only some roles may open. Other roles go to /unauthorized.
function RoleGuard({ allowed }: RoleGuardProps) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (!allowed.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return <Outlet />;
}

export default RoleGuard;
