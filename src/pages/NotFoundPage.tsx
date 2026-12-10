import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <section className="text-center">
        <p className="text-5xl font-bold text-brand">404</p>
        <h1 className="mt-2 text-2xl font-bold">Page not found</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          The page you are looking for does not exist.
        </p>
        <Link
          to="/employees"
          className="mt-6 inline-block rounded-md bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark"
        >
          Go to employees
        </Link>
      </section>
    </main>
  );
}

export default NotFoundPage;
