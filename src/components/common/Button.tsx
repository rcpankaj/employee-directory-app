import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';

// "extends" means: take every normal <button> prop (onClick, disabled, ...) and add our own.
// ButtonHTMLAttributes is the React type that lists all the attributes a <button> accepts.
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  // A union type: only these three strings are allowed. "?" makes it optional.
  variant?: 'primary' | 'secondary' | 'danger';
}

// One place for the button look, so we don't copy long class lists around.
function Button({
  variant = 'primary',
  type = 'button',
  className,
  // "...props" collects every other prop (onClick, disabled, children, ...)
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        'rounded-md px-4 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2',
        variant === 'primary' &&
          'bg-brand text-white hover:bg-brand-dark focus:ring-brand',
        variant === 'secondary' &&
          'border border-gray-300 bg-white text-gray-900 hover:bg-gray-100 focus:ring-brand dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700',
        variant === 'danger' &&
          'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
        className,
      )}
      // and passes them on to the real <button>
      {...props}
    />
  );
}

export default Button;
