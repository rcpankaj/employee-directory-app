import TextField from '../common/TextField';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

// The search box. It only shows and reports the text; the page decides how to search.
function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <TextField
      label="Search by name, email or job title"
      value={value}
      onChange={onChange}
    />
  );
}

export default SearchBar;
