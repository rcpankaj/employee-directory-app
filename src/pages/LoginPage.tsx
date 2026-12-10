import clsx from 'clsx';
import { useState, type SubmitEvent } from 'react';
import { Navigate, useNavigate } from 'react-router';
import TextField from '../components/common/TextField';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types/auth';
import { ROLE_LABELS, ROLES } from '../utils/constants';

interface LoginErrors {
  username?: string;
  password?: string;
}

function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>('admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});
  const [loginError, setLoginError] = useState('');

  // Already logged in? There's nothing to do here.
  if (user) {
    return <Navigate to="/employees" replace />;
  }

  function handleRoleChange(newRole: Role) {
    setRole(newRole);
    setLoginError('');
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // Stop the browser from reloading the page, which is what a form does by default
    event.preventDefault();

    const newErrors: LoginErrors = {};
    if (!username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    setLoginError('');
    if (newErrors.username || newErrors.password) {
      return;
    }

    if (login(username.trim(), password, role)) {
      navigate('/employees', { replace: true });
    } else {
      setLoginError('Invalid username or password for this role');
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <section className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <h1 className="text-center text-2xl font-bold">Employee Directory</h1>
        <p className="mt-1 text-center text-sm text-gray-600 dark:text-gray-400">
          Log in to continue
        </p>

        <div
          role="group"
          aria-label="Login type"
          className="mt-6 grid grid-cols-2 gap-1 rounded-md bg-gray-100 p-1 dark:bg-gray-800"
        >
          {ROLES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={role === option}
              onClick={() => handleRoleChange(option)}
              className={clsx(
                'rounded px-3 py-2 text-sm font-medium',
                role === option
                  ? 'bg-brand text-white'
                  : 'text-gray-700 hover:bg-white dark:text-gray-300 dark:hover:bg-gray-700',
              )}
            >
              Login as {ROLE_LABELS[option]}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <TextField
            label="Username"
            value={username}
            onChange={setUsername}
            error={errors.username}
            autoComplete="username"
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            error={errors.password}
            autoComplete="current-password"
          />

          {loginError && (
            <p
              role="alert"
              className="rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300"
            >
              {loginError}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950"
          >
            Log in
          </button>
        </form>
      </section>
    </main>
  );
}

export default LoginPage;
