import clsx from 'clsx';
import { Link, NavLink } from 'react-router';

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
      </nav>
    </header>
  );
}

export default Header;
