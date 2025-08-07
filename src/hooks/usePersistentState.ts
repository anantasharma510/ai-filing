import { useState, useEffect } from 'react';

export function usePersistentState<T>(
  key: string,
  defaultValue: T
): [T, (value: T) => void] {
  const [state, setState] = useState<T>(defaultValue);

  useEffect(() => {
    // Load from localStorage on mount
    const stored = localStorage.getItem(key);
    if (stored !== null) {
      try {
        setState(JSON.parse(stored));
      } catch {
        setState(defaultValue);
      }
    }
  }, [key, defaultValue]);

  const setPersistentState = (value: T) => {
    setState(value);
    localStorage.setItem(key, JSON.stringify(value));
  };

  return [state, setPersistentState];
}

// Special hook for one-time popups that should never show again once closed
export function useOneTimePopup(
  key: string,
  defaultValue: boolean = true
): [boolean, (value: boolean) => void] {
  return usePersistentState(key, defaultValue);
}

// Special hook for session-based popups that show once per browser session/tab
export function useSessionPopup(
  key: string,
  defaultValue: boolean = true
): [boolean, (value: boolean) => void] {
  const [state, setState] = useState<boolean>(defaultValue);

  useEffect(() => {
    // Load from sessionStorage on mount
    const stored = sessionStorage.getItem(key);
    if (stored !== null) {
      try {
        setState(JSON.parse(stored));
      } catch {
        setState(defaultValue);
      }
    }
  }, [key, defaultValue]);

  const setSessionState = (value: boolean) => {
    setState(value);
    sessionStorage.setItem(key, JSON.stringify(value));
  };

  return [state, setSessionState];
}
