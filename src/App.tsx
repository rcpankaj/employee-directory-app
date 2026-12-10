import { Navigate, Route, Routes } from 'react-router';
import ProtectedRoute from './components/auth/ProtectedRoute';
import RoleGuard from './components/auth/RoleGuard';
import Layout from './components/layout/Layout';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';
import EmployeeDetailsPage from './pages/EmployeeDetailsPage';
import EmployeesPage from './pages/EmployeesPage';
import FavoritesPage from './pages/FavoritesPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import UnauthorizedPage from './pages/UnauthorizedPage';

// All the app's routes. A route without a path only adds a wrapper around the routes inside it.
function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Navigate to="/employees" replace />} />

      {/* Must be logged in */}
      <Route element={<ProtectedRoute />}>
        {/* Every page inside gets the Header */}
        <Route element={<Layout />}>
          <Route path="/employees" element={<EmployeesPage />} />
          <Route path="/employees/:id" element={<EmployeeDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* Admin only */}
          <Route element={<RoleGuard allowed={['admin']} />}>
            <Route path="/employees/new" element={<AddEmployeePage />} />
            <Route path="/employees/:id/edit" element={<EditEmployeePage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
