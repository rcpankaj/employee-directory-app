import { Link } from 'react-router';
import type { Employee } from '../../types/employee';

interface EmployeeCardProps {
  employee: Employee;
}

// One employee's summary in the list.
function EmployeeCard({ employee }: EmployeeCardProps) {
  const fullName = `${employee.firstName} ${employee.lastName}`;

  return (
    <article className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <img
        src={employee.image}
        alt={fullName}
        loading="lazy"
        className="h-16 w-16 shrink-0 rounded-full bg-gray-100 dark:bg-gray-700"
      />
      <div className="min-w-0">
        <h2 className="truncate font-semibold text-gray-900 dark:text-gray-100">
          <Link
            to={`/employees/${employee.id}`}
            className="hover:underline focus:outline-none focus:ring-2 focus:ring-brand"
          >
            {fullName}
          </Link>
        </h2>
        <p className="truncate text-sm text-gray-600 dark:text-gray-400">
          {employee.title}
        </p>
        <p className="truncate text-sm text-gray-600 dark:text-gray-400">
          {employee.department} · {employee.city}
        </p>
      </div>
    </article>
  );
}

export default EmployeeCard;
