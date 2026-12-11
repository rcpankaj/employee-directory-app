import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import Loader from '../components/common/Loader';
import EmployeeList from '../components/employee/EmployeeList';
import { useEmployees } from '../context/EmployeesContext';

// Shows the employees. Handles all four states: loading, error, empty and success.
function EmployeesPage() {
  const { employees, status, retry } = useEmployees();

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
    return <EmployeeList employees={employees} />;
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">Employees</h1>
      <div className="mt-4">{renderContent()}</div>
    </section>
  );
}

export default EmployeesPage;
