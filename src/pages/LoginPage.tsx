import clsx from 'clsx';
import { useState, type SubmitEvent } from 'react';
import { Navigate, useNavigate } from 'react-router';
import Button from '../components/common/Button';
import Logo from '../components/common/Logo';
import TextField from '../components/common/TextField';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types/auth';
import { ROLE_DESCRIPTIONS, ROLE_LABELS, ROLES } from '../utils/constants';
import { EYEBROW_CLASSES } from '../utils/styles';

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
    <main className="flex min-h-screen flex-col lg:flex-row">
      {/* Left side: the welcome panel. Hidden on small screens so the form comes first. */}
      <aside className="hidden flex-1 flex-col justify-between gap-10 bg-cream px-14 py-12 lg:flex dark:bg-night-card">
        <Logo />
        <div className="max-w-md">
          <p className={EYEBROW_CLASSES}>The people directory</p>
          <h2 className="mt-4 font-display text-6xl font-semibold leading-[1.02] tracking-tight">
            Good work starts with good people.
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-olive dark:text-mist-muted">
            Find the right colleague, see how teams fit together, and know who
            to reach out to.
          </p>
        </div>
        <svg
          width="260"
          height="150"
          viewBox="0 0 260 150"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 120 L20 82 L114 82"
            className="stroke-olive-line"
            strokeWidth="2"
          />
          <path
            d="M130 66 L130 30 L212 30"
            className="stroke-olive-line"
            strokeWidth="2"
          />
          <path
            d="M146 82 L204 82 L204 120"
            className="stroke-olive-line"
            strokeWidth="2"
          />
          <circle
            cx="20"
            cy="120"
            r="6"
            className="fill-cream stroke-ink-header dark:fill-night-card dark:stroke-lime"
            strokeWidth="2"
          />
          <circle
            cx="212"
            cy="30"
            r="6"
            className="fill-cream stroke-ink-header dark:fill-night-card dark:stroke-lime"
            strokeWidth="2"
          />
          <circle
            cx="204"
            cy="120"
            r="6"
            className="fill-cream stroke-ink-header dark:fill-night-card dark:stroke-lime"
            strokeWidth="2"
          />
          <circle
            cx="130"
            cy="82"
            r="16"
            className="fill-lime stroke-ink-header"
            strokeWidth="2"
          />
          <path
            d="M130 74 v16 M122 82 h16"
            className="stroke-ink-header"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </aside>

      {/* Right side: the login form */}
      <section className="flex flex-[1.2] items-center justify-center bg-white px-6 py-12 dark:bg-night">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            Employee Directory
          </h1>
          <p className="mb-6 mt-2 text-olive dark:text-mist-muted">
            Log in to open the directory.
          </p>

          <div role="group" aria-label="Login type">
            <span className="mb-1.5 block text-xs font-semibold text-olive dark:text-mist-muted">
              Account type
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {ROLES.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={role === option}
                  onClick={() => handleRoleChange(option)}
                  className={clsx(
                    'flex flex-col gap-1.5 rounded-xl border p-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:focus-visible:ring-lime',
                    role === option
                      ? 'border-brand bg-cream/60 ring-1 ring-brand dark:border-lime dark:bg-night-input dark:ring-lime'
                      : 'border-olive-line bg-white hover:bg-cream/50 dark:border-night-field dark:bg-night dark:hover:bg-night-input',
                  )}
                >
                  <span className="flex items-center justify-between text-sm font-semibold">
                    Login as {ROLE_LABELS[option]}
                    {role === option && (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" className="fill-lime" />
                        <path
                          d="M8 12.4l2.6 2.6 5-5.6"
                          className="stroke-ink-header"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="text-xs text-olive dark:text-mist-muted">
                    {ROLE_DESCRIPTIONS[option]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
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
                className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300"
              >
                {loginError}
              </p>
            )}

            <Button type="submit" className="w-full py-3.5 text-[15px]">
              Log in
            </Button>
          </form>

          <p className="mt-6 border-t border-olive-card pt-4 text-[12.5px] text-olive-soft dark:border-night-line dark:text-mist-muted">
            Login works only with an account that has the selected role.
          </p>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
