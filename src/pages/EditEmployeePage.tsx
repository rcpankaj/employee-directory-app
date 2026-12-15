import { Link, useNavigate, useParams } from 'react-router';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import Loader from '../components/common/Loader';
import EmployeeForm from '../components/employee/EmployeeForm';
import { useEmployees } from '../context/EmployeesContext';
import type { Employee, EmployeeFormData } from '../types/employee';
import { EYEBROW_CLASSES } from '../utils/styles';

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
    <section className="max-w-[960px]">
      <Link
        to={`/employees/${id}`}
        className="inline-flex items-center gap-1.5 rounded text-[13.5px] text-olive hover:text-ink focus:outline-none focus:ring-2 focus:ring-brand dark:text-mist-muted dark:hover:text-mist dark:focus:ring-lime"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M15 6l-6 6 6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back to employee
      </Link>
      <p className={`${EYEBROW_CLASSES} mt-5`}>Edit record</p>
      <h1 className="mt-2.5 font-display text-3xl font-semibold tracking-tight">
        Edit employee
      </h1>
      <p className="mt-2 text-olive dark:text-mist-muted">
        Update this teammate&apos;s directory details. Changes are saved in this
        browser.
      </p>
      <div className="mt-6">{renderContent(employee)}</div>
    </section>
  );
}

export default EditEmployeePage;
