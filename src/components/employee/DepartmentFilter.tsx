import { useId } from 'react';
import { ALL_DEPARTMENTS } from '../../utils/constants';

interface DepartmentFilterProps {
  departments: string[];
  value: string;
  onChange: (value: string) => void;
}

// A dropdown to show only one department.
function DepartmentFilter({
  departments,
  value,
  onChange,
}: DepartmentFilterProps) {
  const id = useId();

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        Department
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
      >
        <option value={ALL_DEPARTMENTS}>All departments</option>
        {departments.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>
    </div>
  );
}

export default DepartmentFilter;
