import { useCallback, useEffect, useState } from 'react';

const read = (key) => {
  try {
    return JSON.parse(sessionStorage.getItem(key)) ?? {};
  } catch {
    return {};
  }
};

/**
 * State that survives a reload or crash in the same tab. Fields named in `secret`
 * are never written to storage.
 */
export function useDraft(key, initial, secret = []) {
  const [values, setValues] = useState(() => ({ ...initial, ...read(key) }));

  useEffect(() => {
    const safe = Object.fromEntries(Object.entries(values).filter(([name]) => !secret.includes(name)));
    try {
      sessionStorage.setItem(key, JSON.stringify(safe));
    } catch {
      // Storage may be blocked; the form still works without recovery.
    }
  }, [values]); // eslint-disable-line react-hooks/exhaustive-deps

  const clear = useCallback(() => {
    try {
      sessionStorage.removeItem(key);
    } catch { /* nothing to clear */ }
  }, [key]);

  return [values, setValues, clear];
}
