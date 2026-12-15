import { Link } from 'react-router';
import ButtonLink from '../components/common/ButtonLink';
import Logo from '../components/common/Logo';
import { EYEBROW_CLASSES } from '../utils/styles';

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-6 py-4 sm:px-10">
        <Link to="/employees" className="inline-block rounded-lg">
          <Logo />
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 pb-14 pt-6">
        <section className="max-w-lg text-center">
          <svg
            width="220"
            height="110"
            viewBox="0 0 220 110"
            fill="none"
            aria-hidden="true"
            className="mx-auto mb-5"
          >
            <path
              d="M30 86 L30 55 L92 55"
              className="stroke-olive-line dark:stroke-night-field"
              strokeWidth="2"
            />
            <path
              d="M128 55 L190 55 L190 86"
              className="stroke-olive-line dark:stroke-night-field"
              strokeWidth="2"
              strokeDasharray="4 6"
            />
            <circle
              cx="30"
              cy="86"
              r="6"
              className="fill-cream stroke-ink-header dark:fill-night dark:stroke-lime"
              strokeWidth="2"
            />
            <circle
              cx="190"
              cy="86"
              r="6"
              className="fill-cream stroke-ink-header dark:fill-night dark:stroke-lime"
              strokeWidth="2"
            />
            <circle
              cx="110"
              cy="55"
              r="18"
              className="fill-lime stroke-ink-header"
              strokeWidth="2"
            />
            <path
              d="M104 49 l12 12 M116 49 l-12 12"
              className="stroke-ink-header"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          <p className={EYEBROW_CLASSES}>Error 404</p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight">
            We can&apos;t find that page
          </h1>
          <p className="mt-4 leading-relaxed text-olive dark:text-mist-muted">
            The page you are looking for does not exist, or the link may have
            moved. Check the address, or jump back to the directory.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/employees">Go to employees</ButtonLink>
            <ButtonLink to="/login" variant="secondary">
              Log in
            </ButtonLink>
          </div>
        </section>
      </main>
    </div>
  );
}

export default NotFoundPage;
