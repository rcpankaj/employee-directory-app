import { useId } from 'react';
import { ALL_DEPARTMENTS } from '../../utils/constants';
import { INPUT_CLASSES } from '../../utils/styles';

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
      <label htmlFor={id} className="sr-only">
        Department
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={INPUT_CLASSES}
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
