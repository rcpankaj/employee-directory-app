import ButtonLink from '../components/common/ButtonLink';
import { useAuth } from '../context/AuthContext';
import { ROLE_LABELS } from '../utils/constants';
import { EYEBROW_CLASSES } from '../utils/styles';

function UnauthorizedPage() {
  const { user } = useAuth();

  return (
    <section className="mx-auto max-w-md py-10 text-center">
      <span className="mb-6 inline-flex h-[68px] w-[68px] items-center justify-center rounded-[18px] bg-lime">
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="10.5"
            width="16"
            height="9.5"
            rx="2.5"
            className="stroke-ink-header"
            strokeWidth="2"
          />
          <path
            d="M8 10.5V7a4 4 0 0 1 8 0v3.5"
            className="stroke-ink-header"
            strokeWidth="2"
          />
          <circle cx="12" cy="15" r="1.5" className="fill-ink-header" />
        </svg>
      </span>
      <p className={EYEBROW_CLASSES}>403 · Access denied</p>
      <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight">
        You don&apos;t have access to this page
      </h1>
      <p className="mt-4 leading-relaxed text-olive dark:text-mist-muted">
        You are logged in as{' '}
        <strong className="font-semibold text-ink dark:text-mist">
          {user ? ROLE_LABELS[user.role] : 'a guest'}
        </strong>
        , and this role is not allowed to open that page.
      </p>
      <ButtonLink to="/employees" className="mt-7">
        Back to employees
      </ButtonLink>
    </section>
  );
}

export default UnauthorizedPage;
