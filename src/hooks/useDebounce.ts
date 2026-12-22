<<<<<<< HEAD
<<<<<<< HEAD
import { useEffect, useState } from "react";

export const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedValue(value), delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debouncedValue;
};
=======
=======
>>>>>>> a562642 (feat: implement search functionality with SearchCombobox, RecentSearches, and SearchResults components; define Artist and Track types)
import { useEffect, useState } from 'react'

export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedValue(value), delay)

    return () => clearTimeout(timeout)
  }, [value, delay])

  return debouncedValue
}
<<<<<<< HEAD
>>>>>>> 165fb88 (feat: add authentication layout with header, sidebar, and search functionality)
=======
=======
import { useEffect, useState } from "react";

export const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedValue(value), delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debouncedValue;
};
>>>>>>> d395b54 (feat: implement search functionality with SearchCombobox, RecentSearches, and SearchResults components; define Artist and Track types)
>>>>>>> a562642 (feat: implement search functionality with SearchCombobox, RecentSearches, and SearchResults components; define Artist and Track types)
