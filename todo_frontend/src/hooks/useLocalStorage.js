import { useEffect, useState } from 'react';

/**
 * PUBLIC_INTERFACE
 * useLocalStorage persists a state value under a key using window.localStorage.
 * It handles JSON serialization/deserialization and provides a safe initializer.
 * @param {string} key - Storage key
 * @param {any} initialValue - Fallback initial value
 * @returns {[any, Function]} - [value, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw != null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write errors (e.g., storage full, private mode)
    }
  }, [key, value]);

  return [value, setValue];
}
