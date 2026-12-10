function UnauthorizedPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold">Access denied</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Your role is not allowed to open this page.
      </p>
    </section>
  );
}

export default UnauthorizedPage;
