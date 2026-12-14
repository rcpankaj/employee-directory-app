import { Link, useParams } from 'react-router';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import Loader from '../components/common/Loader';
import { useEmployees } from '../context/EmployeesContext';
import type { Employee } from '../types/employee';

interface DetailRowProps {
  label: string;
  value: string;
}

// One "label: value" line, for example "Email: john@x.com".
function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div>
      <dt className="text-sm text-gray-600 dark:text-gray-400">{label}</dt>
      <dd className="break-words font-medium text-gray-900 dark:text-gray-100">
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
    <article className="flex flex-col gap-6 rounded-lg border border-gray-200 bg-white p-6 sm:flex-row dark:border-gray-700 dark:bg-gray-800">
      <img
        src={employee.image}
        alt={fullName}
        className="h-32 w-32 shrink-0 rounded-full bg-gray-100 dark:bg-gray-700"
      />
      <div className="min-w-0">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {fullName}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">{employee.title}</p>
        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <DetailRow label="Department" value={employee.department} />
          <DetailRow label="City" value={employee.city} />
          <DetailRow label="Email" value={employee.email} />
          <DetailRow label="Phone" value={employee.phone} />
        </dl>
      </div>
    </article>
  );
}

// Shows one employee. Handles all the states: loading, error, not found and success.
function EmployeeDetailsPage() {
  // useParams reads the ":id" part of the URL, for example "5" in "/employees/5".
  // It is always a string, but Employee.id is a number, so we convert it.
  const { id } = useParams();
  const { employees, status, retry } = useEmployees();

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
    return <EmployeeDetails employee={employee} />;
  }

  return (
    <section>
      <Link
        to="/employees"
        className="text-brand hover:underline focus:outline-none focus:ring-2 focus:ring-brand dark:text-indigo-400"
      >
        ← Back to employees
      </Link>
      <div className="mt-4">{renderContent()}</div>
    </section>
  );
}

export default EmployeeDetailsPage;
