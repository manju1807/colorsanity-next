'use client';

import { useEffect, useState } from 'react';

// A custom hook to use localStorage as React state
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Reads the value from localStorage or falls back to initialValue if not found
  const readValue = (): T => {
    // Ensure this code only runs in the browser
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      // Parse JSON if item exists, else return initial value
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key “${key}”:`, error);
      return initialValue;
    }
  };

  // Initialize state with the localStorage value
  const [storedValue, setStoredValue] = useState<T>(readValue);

  // When the storedValue changes, update localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Error setting localStorage key “${key}”:`, error);
    }
  }, [key, storedValue]);

  // Allow manual update, supports functional updates like useState
  const setValue = (value: T | ((val: T) => T)) => {
    setStoredValue((prev) => (value instanceof Function ? value(prev) : value));
  };

  // Return the value and the setter as a tuple (same as useState)
  return [storedValue, setValue] as const;
}

/* 
<---- Usage Example: ---->

import React from 'react';
import { useLocalStorage } from './useLocalStorage';

export default function ThemeToggle() {
  // Store theme in localStorage with key 'theme', defaulting to 'light'
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');

  // Toggle between light and dark theme
  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div style={{ padding: '20px', background: theme === 'dark' ? '#222' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
      <h2>Current theme: {theme}</h2>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'} theme
      </button>
    </div>
  );
}

*/
