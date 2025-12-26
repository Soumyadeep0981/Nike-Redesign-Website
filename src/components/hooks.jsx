import { useState, useEffect } from 'react';
import React from 'react';

/**
 * A custom hook that delays updating a value until a certain amount of time has passed.
 * This is useful for performance, like waiting for the user to stop typing before searching.
 */
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

/**
 * A helper function to highlight the search term within a string of text.
 */
export const getHighlightedText = (text, highlight) => {
  const h = highlight || "";
  const parts = text.split(new RegExp(`(${h})`, 'gi'));
  return (
    <span>
      {parts.map((part, i) =>
        h && part.toLowerCase() === h.toLowerCase() ? (
          <strong key={i} className="font-bold">{part}</strong>
        ) : (
          part
        )
      )}
    </span>
  );
};