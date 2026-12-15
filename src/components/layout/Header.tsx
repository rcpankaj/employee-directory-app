import clsx from 'clsx';
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { ROLE_LABELS } from '../../utils/constants';
import Logo from '../common/Logo';

// NavLink tells us if its link matches the current URL, so we can highlight it.
function navLinkClass({ isActive }: { isActive: boolean }) {
  return clsx(
    'rounded-lg px-3 py-1.5 text-[13px]',
    isActive
      ? 'bg-cream/15 font-medium text-cream'
      : 'text-cream/70 hover:text-cream',
  );
}

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <header className="bg-ink-header text-cream dark:border-b dark:border-night-line">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-10"
      >
        <Link to="/employees" className="rounded-lg">
          <Logo />
        </Link>
        <div className="flex gap-1 sm:ml-2">
          <NavLink to="/employees" className={navLinkClass}>
            Employees
          </NavLink>
        </div>

        {user && (
          <div className="ml-auto flex items-center gap-3">
            <span
              className={clsx(
                'inline-flex items-center rounded-full px-3 py-1 text-xs',
                user.role === 'admin'
                  ? 'bg-lime font-semibold text-ink-header'
                  : 'border border-cream/25 text-cream/80',
              )}
            >
              {ROLE_LABELS[user.role]} access
            </span>
            <span className="hidden text-[13.5px] font-medium sm:inline">
              {user.name}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out"
              className="inline-flex rounded-lg p-1.5 text-cream/70 hover:text-cream focus:outline-none focus:ring-2 focus:ring-lime"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M15 12H4m0 0 3.5-3.5M4 12l3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 5h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
