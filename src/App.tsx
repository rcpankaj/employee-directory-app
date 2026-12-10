import { Navigate, Route, Routes } from 'react-router';
import Layout from './components/layout/Layout';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';
import EmployeeDetailsPage from './pages/EmployeeDetailsPage';
import EmployeesPage from './pages/EmployeesPage';
import FavoritesPage from './pages/FavoritesPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import UnauthorizedPage from './pages/UnauthorizedPage';

// All the app's routes. Login checks (ProtectedRoute) and admin-only checks (RoleGuard)
// are added around these routes in step 2.
function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Navigate to="/employees" replace />} />

      {/* A route without a path only adds a wrapper: every page inside gets the Layout */}
      <Route element={<Layout />}>
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/employees/new" element={<AddEmployeePage />} />
        <Route path="/employees/:id" element={<EmployeeDetailsPage />} />
        <Route path="/employees/:id/edit" element={<EditEmployeePage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
