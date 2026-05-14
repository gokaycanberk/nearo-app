import { useEffect, useState } from 'react';

/**
 * Returns `value` after it has stayed stable for `delayMs`.
 * Use for search fields before hitting network or Places APIs.
 */
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}
