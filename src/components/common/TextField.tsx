import clsx from 'clsx';
import { useId } from 'react';
import { INPUT_CLASSES } from '../../utils/styles';

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  type?: 'text' | 'password' | 'email' | 'tel';
  error?: string;
  autoComplete?: string;
}

// A labelled input with an optional error message under it.
function TextField({
  label,
  value,
  onChange,
  onBlur,
  type = 'text',
  error,
  autoComplete,
}: TextFieldProps) {
  // useId gives a unique id, so the <label> and the error message can point at this input
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold text-olive dark:text-mist-muted"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={clsx(
          INPUT_CLASSES,
          error && 'border-red-500 dark:border-red-400',
        )}
      />
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default TextField;
