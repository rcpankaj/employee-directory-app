// The app logo: a small lime square with a letter shape, and the app name next to it.
// The text takes its colour from the parent, so it works on dark and light backgrounds.
function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-[7px] bg-lime">
        <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M3 3h10v2.4H5.6v2h5.6v2.4H5.6v2.2H13V14H3z"
            className="fill-ink-header"
          />
        </svg>
      </span>
      <span className="font-display text-base font-semibold tracking-tight">
        Employee Directory
      </span>
    </span>
  );
}

export default Logo;
