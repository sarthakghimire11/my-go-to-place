import { useCallback, useEffect, useState } from 'react';
import { errorMessage } from '../api/client.js';

/** Loads data when `deps` change and ignores answers that arrive too late. */
export function useFetch(load, deps) {
  const [state, setState] = useState({ data: null, error: null, isLoading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let current = true;
    setState((s) => ({ ...s, isLoading: true }));
    load()
      .then((data) => current && setState({ data, error: null, isLoading: false }))
      .catch((error) => current && setState({ data: null, error: errorMessage(error), isLoading: false }));
    return () => { current = false; };
  }, [...deps, version]); // eslint-disable-line react-hooks/exhaustive-deps

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { ...state, reload };
}
