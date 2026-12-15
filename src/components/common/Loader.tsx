// A spinner shown while data is loading.
function Loader() {
  return (
    <div
      role="status"
      className="flex items-center gap-3 text-olive dark:text-mist-muted"
    >
      <div
        aria-hidden="true"
        className="h-6 w-6 animate-spin rounded-full border-2 border-olive-line border-t-brand dark:border-night-field dark:border-t-lime"
      />
      <span>Loading employees...</span>
    </div>
  );
}

export default Loader;
