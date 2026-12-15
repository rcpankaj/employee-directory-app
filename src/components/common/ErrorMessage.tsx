import Button from './Button';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

// Shows what went wrong, with an optional "Try again" button.
function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
    >
      <p>{message}</p>
      {onRetry && (
        <Button onClick={onRetry} className="mt-3">
          Try again
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;
