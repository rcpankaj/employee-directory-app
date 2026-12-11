interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

// Shows what went wrong, with an optional "Try again" button.
function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"
    >
      <p>{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded-md bg-brand px-4 py-2 text-white hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
