import clsx from 'clsx';
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { ROLE_LABELS } from '../../utils/constants';

// NavLink tells us if its link matches the current URL, so we can highlight it.
function navLinkClass({ isActive }: { isActive: boolean }) {
  return clsx(
    'rounded-md px-3 py-2 text-sm font-medium',
    isActive
      ? 'bg-brand text-white'
      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800',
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
    <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center gap-4 p-4 sm:px-6"
      >
        <Link
          to="/employees"
          className="text-lg font-bold text-brand dark:text-white"
        >
          Employee Directory
        </Link>
        <div className="flex gap-2">
          <NavLink to="/employees" className={navLinkClass}>
            Employees
          </NavLink>
          <NavLink to="/favorites" className={navLinkClass}>
            Favorites
          </NavLink>
        </div>

        {user && (
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm font-medium">{user.name}</span>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              {ROLE_LABELS[user.role]}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Log out
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
