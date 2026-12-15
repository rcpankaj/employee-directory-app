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

// A short line under each role on the login page
export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  admin: 'Manage employees',
  user: 'Browse the directory',
};

// How long to wait after the last keystroke before searching (in milliseconds)
export const SEARCH_DEBOUNCE_MS = 300;

// The department filter value that means "show every department"
export const ALL_DEPARTMENTS = '';

// Picture for employees added in the app (a grey person icon, so we don't need an image upload)
export const DEFAULT_EMPLOYEE_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><circle cx='12' cy='8' r='4' fill='%239ca3af'/><path d='M4 21c0-4 4-6 8-6s8 2 8 6z' fill='%239ca3af'/></svg>";
