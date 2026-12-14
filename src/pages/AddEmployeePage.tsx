import { useNavigate } from 'react-router';
import ErrorMessage from '../components/common/ErrorMessage';
import Loader from '../components/common/Loader';
import EmployeeForm from '../components/employee/EmployeeForm';
import { useEmployees } from '../context/EmployeesContext';
import type { EmployeeFormData } from '../types/employee';
import { DEFAULT_EMPLOYEE_IMAGE } from '../utils/constants';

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
    <section>
      <h1 className="text-2xl font-bold">Add employee</h1>
      <div className="mt-4">{renderContent()}</div>
    </section>
  );
}

export default AddEmployeePage;
