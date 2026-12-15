import { Link } from 'react-router';
import type { Employee } from '../../types/employee';
import { CARD_CLASSES } from '../../utils/styles';
import DepartmentBadge from './DepartmentBadge';

interface EmployeeCardProps {
  employee: Employee;
}

// One employee's summary in the list.
function EmployeeCard({ employee }: EmployeeCardProps) {
  const fullName = `${employee.firstName} ${employee.lastName}`;

  return (
    <article
      className={`${CARD_CLASSES} flex items-start gap-4 p-4 hover:border-olive-field dark:hover:border-night-field`}
    >
      <img
        src={employee.image}
        alt={fullName}
        loading="lazy"
        className="h-14 w-14 shrink-0 rounded-full bg-cream dark:bg-night-input"
      />
      <div className="min-w-0 flex-1">
        <h2 className="truncate font-semibold text-ink dark:text-mist">
          <Link
            to={`/employees/${employee.id}`}
            className="rounded hover:underline focus:outline-none focus:ring-2 focus:ring-brand dark:focus:ring-lime"
          >
            {fullName}
          </Link>
        </h2>
        <p className="truncate text-[13px] text-olive-soft dark:text-mist-muted">
          {employee.title}
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <DepartmentBadge department={employee.department} />
          <span className="text-[12.5px] text-olive dark:text-mist-muted">
            {employee.city}
          </span>
        </div>
        <p className="mt-2 truncate text-[12.5px] text-olive dark:text-mist-muted">
          {employee.email}
        </p>
      </div>
    </article>
  );
}

export default EmployeeCard;
