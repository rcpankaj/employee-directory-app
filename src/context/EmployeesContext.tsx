import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from 'react';
import { fetchEmployees } from '../api/employeeApi';
import type { Employee, EmployeeFormData } from '../types/employee';
import { EMPLOYEES_STORAGE_KEY } from '../utils/constants';

type Status = 'loading' | 'error' | 'success';

interface EmployeesState {
  employees: Employee[];
  status: Status;
}

// Every way the state can change
type EmployeesAction =
  | { type: 'fetch_started' }
  | { type: 'fetch_succeeded'; employees: Employee[] }
  | { type: 'fetch_failed' }
  | { type: 'employee_added'; data: EmployeeFormData }
  | { type: 'employee_updated'; employee: Employee }
  | { type: 'employee_deleted'; id: number };

function employeesReducer(
  state: EmployeesState,
  action: EmployeesAction,
): EmployeesState {
  switch (action.type) {
    case 'fetch_started':
      return { ...state, status: 'loading' };
    case 'fetch_succeeded':
      return { employees: action.employees, status: 'success' };
    case 'fetch_failed':
      return { ...state, status: 'error' };
    case 'employee_added': {
      // The new id is one more than the biggest id, so it never clashes with an existing one
      const newId = Math.max(0, ...state.employees.map((e) => e.id)) + 1;
      return {
        ...state,
        employees: [...state.employees, { ...action.data, id: newId }],
      };
    }
    case 'employee_updated':
      return {
        ...state,
        employees: state.employees.map((e) =>
          e.id === action.employee.id ? action.employee : e,
        ),
      };
    case 'employee_deleted':
      return {
        ...state,
        employees: state.employees.filter((e) => e.id !== action.id),
      };
  }
}

interface EmployeesContextValue {
  employees: Employee[];
  status: Status;
  // Tries to fetch the employees again after an error
  retry: () => void;
  addEmployee: (data: EmployeeFormData) => void;
  updateEmployee: (employee: Employee) => void;
  deleteEmployee: (id: number) => void;
}

const EmployeesContext = createContext<EmployeesContextValue | null>(null);

// Reads our saved copy of the employees. Returns null if there is none (or it is broken).
function readStoredEmployees(): Employee[] | null {
  const saved = localStorage.getItem(EMPLOYEES_STORAGE_KEY);
  if (!saved) {
    return null;
  }
  try {
    return JSON.parse(saved) as Employee[];
  } catch {
    localStorage.removeItem(EMPLOYEES_STORAGE_KEY);
    return null;
  }
}

// Runs once, on the first render. A saved copy means we never need to call the API.
function getInitialState(): EmployeesState {
  const stored = readStoredEmployees();
  return stored
    ? { employees: stored, status: 'success' }
    : { employees: [], status: 'loading' };
}

interface EmployeesProviderProps {
  children: ReactNode;
}

export function EmployeesProvider({ children }: EmployeesProviderProps) {
  const [state, dispatch] = useReducer(
    employeesReducer,
    undefined,
    getInitialState,
  );
  const { employees, status } = state;

  // Fetch whenever the status is "loading": on the first visit, and again after retry()
  useEffect(() => {
    if (status !== 'loading') {
      return;
    }
    // If this effect is cleaned up (for example in StrictMode), ignore the old answer
    let ignore = false;
    fetchEmployees()
      .then((fetched) => {
        if (!ignore) {
          dispatch({ type: 'fetch_succeeded', employees: fetched });
        }
      })
      .catch(() => {
        if (!ignore) {
          dispatch({ type: 'fetch_failed' });
        }
      });
    return () => {
      ignore = true;
    };
  }, [status]);

  // Save our copy whenever it changes, so a refresh keeps it
  useEffect(() => {
    if (status === 'success') {
      localStorage.setItem(EMPLOYEES_STORAGE_KEY, JSON.stringify(employees));
    }
  }, [employees, status]);

  function retry() {
    dispatch({ type: 'fetch_started' });
  }

  function addEmployee(data: EmployeeFormData) {
    dispatch({ type: 'employee_added', data });
  }

  function updateEmployee(employee: Employee) {
    dispatch({ type: 'employee_updated', employee });
  }

  function deleteEmployee(id: number) {
    dispatch({ type: 'employee_deleted', id });
  }

  return (
    <EmployeesContext
      value={{
        employees,
        status,
        retry,
        addEmployee,
        updateEmployee,
        deleteEmployee,
      }}
    >
      {children}
    </EmployeesContext>
  );
}

// Same convention as AuthContext: the hook lives next to its provider.
// eslint-disable-next-line react-refresh/only-export-components
export function useEmployees(): EmployeesContextValue {
  const context = useContext(EmployeesContext);
  if (!context) {
    throw new Error('useEmployees must be used inside an EmployeesProvider');
  }
  return context;
}
