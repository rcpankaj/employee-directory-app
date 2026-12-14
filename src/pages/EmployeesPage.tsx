import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import Loader from '../components/common/Loader';
import DepartmentFilter from '../components/employee/DepartmentFilter';
import EmployeeList from '../components/employee/EmployeeList';
import SearchBar from '../components/employee/SearchBar';
import { useAuth } from '../context/AuthContext';
import { useEmployees } from '../context/EmployeesContext';
import { useDebounce } from '../hooks/useDebounce';
import { ALL_DEPARTMENTS, SEARCH_DEBOUNCE_MS } from '../utils/constants';

// Shows the employees with search and a department filter.
// Handles all the states: loading, error, empty, no matches and success.
function EmployeesPage() {
  const { employees, status, retry } = useEmployees();
  const { user } = useAuth();
  const [searchText, setSearchText] = useState('');
  const [department, setDepartment] = useState(ALL_DEPARTMENTS);

  // The input updates on every key; the search waits until typing stops
  const debouncedSearch = useDebounce(searchText, SEARCH_DEBOUNCE_MS);

  // The dropdown options come from the data, so they always match the employees we have
  const departments = useMemo(
    () => [...new Set(employees.map((e) => e.department))].sort(),
    [employees],
  );

  // Calculated from the list and the filters, so we don't keep a second copy in state
  const filteredEmployees = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return employees.filter((employee) => {
      const matchesDepartment =
        department === ALL_DEPARTMENTS || employee.department === department;
      const searchableText =
        `${employee.firstName} ${employee.lastName} ${employee.email} ${employee.title}`.toLowerCase();
      return matchesDepartment && searchableText.includes(query);
    });
  }, [employees, debouncedSearch, department]);

  function renderContent() {
    if (status === 'loading') {
      return <Loader />;
    }
    if (status === 'error') {
      return (
        <ErrorMessage
          message="Could not load the employees. Please check your connection and try again."
          onRetry={retry}
        />
      );
    }
    if (employees.length === 0) {
      return <EmptyState title="No employees found" />;
    }
    if (filteredEmployees.length === 0) {
      return (
        <EmptyState
          title="No matching employees"
          description="Try a different search or department."
        />
      );
    }
    return <EmployeeList employees={filteredEmployees} />;
  }

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Employees</h1>
        {/* Only admins can add (the route is protected too) */}
        {user?.role === 'admin' && (
          <Link
            to="/employees/new"
            className="rounded-md bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            Add employee
          </Link>
        )}
      </div>

      {/* The filters only make sense once there is a list to filter */}
      {status === 'success' && employees.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-2xl">
          <SearchBar value={searchText} onChange={setSearchText} />
          <DepartmentFilter
            departments={departments}
            value={department}
            onChange={setDepartment}
          />
        </div>
      )}

      <div className="mt-4">{renderContent()}</div>
    </section>
  );
}

export default EmployeesPage;
