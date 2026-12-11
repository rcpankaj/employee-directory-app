import type { Employee } from '../../types/employee';
import EmployeeCard from './EmployeeCard';

interface EmployeeListProps {
  employees: Employee[];
}

// A responsive grid of cards: 1 column on phones, 2 on tablets, 3 on laptops.
function EmployeeList({ employees }: EmployeeListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {employees.map((employee) => (
        <EmployeeCard key={employee.id} employee={employee} />
      ))}
    </div>
  );
}

export default EmployeeList;
