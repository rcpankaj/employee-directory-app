import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import Button from '../components/common/Button';
import ButtonLink from '../components/common/ButtonLink';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import Loader from '../components/common/Loader';
import DepartmentBadge from '../components/employee/DepartmentBadge';
import { useAuth } from '../context/AuthContext';
import { useEmployees } from '../context/EmployeesContext';
import type { Employee } from '../types/employee';
import { CARD_CLASSES } from '../utils/styles';

interface DetailRowProps {
  label: string;
  value: string;
}

// One "label: value" line, for example "Email: john@x.com".
function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="border-t border-olive-card py-4 dark:border-night-line">
      <dt className="mb-1 text-xs text-olive-soft dark:text-mist-muted">
        {label}
      </dt>
      <dd className="break-words font-medium text-ink dark:text-mist">
        {value}
      </dd>
    </div>
  );
}

interface EmployeeDetailsProps {
  employee: Employee;
}

function EmployeeDetails({ employee }: EmployeeDetailsProps) {
  const fullName = `${employee.firstName} ${employee.lastName}`;

  return (
    <article className={`${CARD_CLASSES} overflow-hidden`}>
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:p-8">
        <img
          src={employee.image}
          alt={fullName}
          className="h-20 w-20 shrink-0 rounded-full bg-cream dark:bg-night-input"
        />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            {fullName}
          </h1>
          <p className="mb-3 mt-1 text-olive dark:text-mist-muted">
            {employee.title}
          </p>
          <DepartmentBadge department={employee.department} />
        </div>
      </div>
      <dl className="grid grid-cols-1 gap-x-12 px-6 pb-4 sm:grid-cols-2 sm:px-8">
        <DetailRow label="Department" value={employee.department} />
        <DetailRow label="City" value={employee.city} />
        <DetailRow label="Email" value={employee.email} />
        <DetailRow label="Phone" value={employee.phone} />
      </dl>
    </article>
  );
}

// Shows one employee. Handles all the states: loading, error, not found and success.
function EmployeeDetailsPage() {
  // useParams reads the ":id" part of the URL, for example "5" in "/employees/5".
  // It is always a string, but Employee.id is a number, so we convert it.
  const { id } = useParams();
  const { employees, status, retry, deleteEmployee } = useEmployees();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // Only admins see the Edit and Delete buttons (the routes are protected too)
  const isAdmin = user?.role === 'admin';

  const employee = employees.find((e) => e.id === Number(id));

  function renderContent() {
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
    if (!employee) {
      return (
        <EmptyState
          title="Employee not found"
          description="This employee does not exist or was removed."
        />
      );
    }
    return (
      <>
        <EmployeeDetails employee={employee} />
        {isAdmin ? (
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink to={`/employees/${employee.id}/edit`}>Edit</ButtonLink>
            <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>
              Delete
            </Button>
          </div>
        ) : (
          <p className="mt-4 text-[12.5px] text-olive-soft dark:text-mist-muted">
            You can view this record. Editing is limited to admins.
          </p>
        )}
        {isConfirmOpen && (
          <ConfirmDialog
            title="Delete employee?"
            message={`${employee.firstName} ${employee.lastName} will be removed from the directory.`}
            confirmLabel="Delete"
            onConfirm={() => {
              deleteEmployee(employee.id);
              navigate('/employees');
            }}
            onCancel={() => setIsConfirmOpen(false)}
          />
        )}
      </>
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
      <div className="mt-5">{renderContent()}</div>
    </section>
  );
}

export default EmployeeDetailsPage;
