export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image: string;
  department: string;
  title: string; // job title
  city: string;
}

// Form data has no id yet (the app creates the id when adding)
export type EmployeeFormData = Omit<Employee, 'id'>;
