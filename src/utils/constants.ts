import type { Role } from '../types/auth';

// How long to wait for the API before giving up (in milliseconds)
export const API_TIMEOUT_MS = 10_000;

// How many users to fetch from DummyJSON. 30 keeps the list short and easy to review.
export const API_USERS_LIMIT = 30;

// The localStorage key where the logged-in user is saved
export const AUTH_STORAGE_KEY = 'employee-directory:auth';

// The localStorage key where our own copy of the employee list is saved
export const EMPLOYEES_STORAGE_KEY = 'employee-directory:employees';

// Every role, in the order the login tabs show them
export const ROLES: Role[] = ['admin', 'user'];

// How each role is shown in the UI
export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Admin',
  user: 'User',
};

// How long to wait after the last keystroke before searching (in milliseconds)
export const SEARCH_DEBOUNCE_MS = 300;

// The department filter value that means "show every department"
export const ALL_DEPARTMENTS = '';
