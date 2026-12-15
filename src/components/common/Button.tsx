import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import {
  BUTTON_BASE,
  BUTTON_VARIANTS,
  type ButtonVariant,
} from '../../utils/styles';

// "extends" means: take every normal <button> prop (onClick, disabled, ...) and add our own.
// ButtonHTMLAttributes is the React type that lists all the attributes a <button> accepts.
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  // A union type: only these three strings are allowed. "?" makes it optional.
  variant?: ButtonVariant;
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
      className={clsx(BUTTON_BASE, BUTTON_VARIANTS[variant], className)}
      // and passes them on to the real <button>
      {...props}
    />
  );
}

export default Button;
