import clsx from 'clsx';
import { Link, type LinkProps } from 'react-router';
import {
  BUTTON_BASE,
  BUTTON_VARIANTS,
  type ButtonVariant,
} from '../../utils/styles';

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
}

// A <Link> that looks like a Button. Use it to go to another page (a <button> is for actions).
function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={clsx(BUTTON_BASE, BUTTON_VARIANTS[variant], className)}
      {...props}
    />
  );
}

export default ButtonLink;
