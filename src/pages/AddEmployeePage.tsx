import { Link, useNavigate } from 'react-router';
import ErrorMessage from '../components/common/ErrorMessage';
import Loader from '../components/common/Loader';
import EmployeeForm from '../components/employee/EmployeeForm';
import { useEmployees } from '../context/EmployeesContext';
import type { EmployeeFormData } from '../types/employee';
import { DEFAULT_EMPLOYEE_IMAGE } from '../utils/constants';
import { EYEBROW_CLASSES } from '../utils/styles';

const EMPTY_FORM: EmployeeFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  image: DEFAULT_EMPLOYEE_IMAGE,
  department: '',
  title: '',
  city: '',
};

// Admin only (the route is protected by RoleGuard). Shows an empty form.
function AddEmployeePage() {
  const { status, retry, addEmployee } = useEmployees();
  const navigate = useNavigate();

  function handleSubmit(data: EmployeeFormData) {
    addEmployee(data);
    navigate('/employees');
  }

  function renderContent() {
    // Wait for the list first: a new employee added while loading would be replaced by the fetched list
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
    return (
      <EmployeeForm
        initialValues={EMPTY_FORM}
        submitLabel="Add employee"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/employees')}
      />
    );
  }

  return (
    <section className="max-w-[960px]">
      <Link
        to="/employees"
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
        Back to employees
      </Link>
      <p className={`${EYEBROW_CLASSES} mt-5`}>New record</p>
      <h1 className="mt-2.5 font-display text-3xl font-semibold tracking-tight">
        Add employee
      </h1>
      <p className="mt-2 text-olive dark:text-mist-muted">
        Add a teammate to the directory. They show up in the list once saved.
      </p>
      <div className="mt-6">{renderContent()}</div>
    </section>
  );
}

export default AddEmployeePage;
