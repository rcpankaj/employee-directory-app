import { useNavigate, useParams } from 'react-router';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import Loader from '../components/common/Loader';
import EmployeeForm from '../components/employee/EmployeeForm';
import { useEmployees } from '../context/EmployeesContext';
import type { Employee, EmployeeFormData } from '../types/employee';

// Admin only (the route is protected by RoleGuard). Shows the form filled with the employee.
function EditEmployeePage() {
  // useParams reads the ":id" part of the URL. It is a string, so we convert it to a number.
  const { id } = useParams();
  const { employees, status, retry, updateEmployee } = useEmployees();
  const navigate = useNavigate();

  const employee = employees.find((e) => e.id === Number(id));

  function renderContent(found: Employee | undefined) {
    if (status === 'loading') {
      return <Loader />;
    }
    if (status === 'error') {
      return (
        <ErrorMessage
          message="Could not load the employee. Please check your connection and try again."
          onRetry={retry}
        />
      );
    }
    if (!found) {
      return (
        <EmptyState
          title="Employee not found"
          description="This employee does not exist or was removed."
        />
      );
    }

    // A const keeps the "not undefined" check, even inside the function below
    const current = found;

    function handleSubmit(data: EmployeeFormData) {
      // Keep the same id, and replace the rest with the form data
      updateEmployee({ ...data, id: current.id });
      navigate(`/employees/${current.id}`);
    }

    return (
      <EmployeeForm
        initialValues={current}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/employees/${current.id}`)}
      />
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">Edit employee</h1>
      <div className="mt-4">{renderContent(employee)}</div>
    </section>
  );
}

export default EditEmployeePage;
