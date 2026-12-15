import { useMemo, useState } from 'react';
import ButtonLink from '../components/common/ButtonLink';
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
import { EYEBROW_CLASSES } from '../utils/styles';

interface StatTileProps {
  label: string;
  value: number;
}

// A small box with a big number and a label, for example "30 Employees".
function StatTile({ label, value }: StatTileProps) {
  return (
    <div className="min-w-24 rounded-2xl border border-olive-line bg-white/60 px-5 py-3 dark:border-night-line dark:bg-night-card">
      <dd className="font-display text-3xl font-bold leading-none">{value}</dd>
      <dt className="mt-1 text-xs text-olive-soft dark:text-mist-muted">
        {label}
      </dt>
    </div>
  );
}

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

  // How many different cities the employees live in (a Set keeps each city once)
  const cityCount = useMemo(
    () => new Set(employees.map((e) => e.city)).size,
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

  const isAdmin = user?.role === 'admin';
  // Show the filters only once there is a list to filter
  const showFilters = status === 'success' && employees.length > 0;

  return (
    <section>
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className={`${EYEBROW_CLASSES} flex items-center gap-2`}>
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] rounded-full bg-lime"
            />
            {isAdmin ? 'People operations' : 'People and culture'}
          </p>
          <h1 className="mt-3.5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {isAdmin ? 'Manage employees' : 'Employee directory'}
          </h1>
          <p className="mt-2.5 text-olive dark:text-mist-muted">
            {isAdmin
              ? 'Add teammates and keep directory records up to date.'
              : 'Find colleagues, explore teams, and get in touch.'}
          </p>
        </div>

        {/* A few numbers for admins, calculated from the list */}
        {isAdmin && status === 'success' && (
          <dl className="flex gap-3">
            <StatTile label="Employees" value={employees.length} />
            <StatTile label="Departments" value={departments.length} />
            <StatTile label="Locations" value={cityCount} />
          </dl>
        )}
      </div>

      {(showFilters || isAdmin) && (
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {showFilters && (
            <>
              <div className="min-w-0 flex-1 basis-60">
                <SearchBar value={searchText} onChange={setSearchText} />
              </div>
              <div className="w-full sm:w-auto sm:min-w-44">
                <DepartmentFilter
                  departments={departments}
                  value={department}
                  onChange={setDepartment}
                />
              </div>
              {!isAdmin && (
                <span className="ml-auto text-[13px] font-medium text-olive dark:text-mist-muted">
                  {filteredEmployees.length} people
                </span>
              )}
            </>
          )}
          {/* Only admins can add (the route is protected too) */}
          {isAdmin && (
            <ButtonLink to="/employees/new" className="ml-auto">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              Add employee
            </ButtonLink>
          )}
        </div>
      )}

      <div className="mt-5">{renderContent()}</div>
    </section>
  );
}

export default EmployeesPage;
