import { useId } from 'react';
import { INPUT_CLASSES } from '../../utils/styles';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

// The search box. It only shows and reports the text; the page decides how to search.
function SearchBar({ value, onChange }: SearchBarProps) {
  const id = useId();

  return (
    <div className="relative">
      {/* sr-only hides the label from the eyes but screen readers still read it */}
      <label htmlFor={id} className="sr-only">
        Search by name, email or job title
      </label>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="absolute left-3.5 top-1/2 -translate-y-1/2"
      >
        <circle
          cx="11"
          cy="11"
          r="7"
          className="stroke-olive-soft"
          strokeWidth="2"
        />
        <path
          d="M20 20l-3.5-3.5"
          className="stroke-olive-soft"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by name, email or job title"
        className={`${INPUT_CLASSES} pl-10`}
      />
    </div>
  );
}

export default SearchBar;
