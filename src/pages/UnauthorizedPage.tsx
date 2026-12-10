import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { ROLE_LABELS } from '../utils/constants';

function UnauthorizedPage() {
  const { user } = useAuth();

  return (
    <section>
      <h1 className="text-2xl font-bold">Access denied</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        You are logged in as {user ? ROLE_LABELS[user.role] : 'a guest'}, and
        this role is not allowed to open that page.
      </p>
      <Link
        to="/employees"
        className="mt-4 inline-block font-medium text-brand hover:underline dark:text-indigo-400"
      >
        Back to employees
      </Link>
    </section>
  );
}

export default UnauthorizedPage;
