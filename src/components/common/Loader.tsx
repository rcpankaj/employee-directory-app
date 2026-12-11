// A spinner shown while data is loading.
function Loader() {
  return (
    <div
      role="status"
      className="flex items-center gap-3 text-gray-600 dark:text-gray-400"
    >
      <div
        aria-hidden="true"
        className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-brand dark:border-gray-600"
      />
      <span>Loading employees...</span>
    </div>
  );
}

export default Loader;
