import { useEffect, useState } from 'react';

// Returns `value` only after it has stopped changing for `delayMs`.
// Example: while the user types "anna" fast, the result stays the same until they pause.
export function useDebounce<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delayMs);
    // If the value changes again before the timer ends, cancel it and start over
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debouncedValue;
}
