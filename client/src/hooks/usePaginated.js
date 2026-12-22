import { useCallback, useEffect, useRef, useState } from 'react';
import { errorMessage } from '../api/client.js';

/** "Load more" lists. `key` changes (new search, new restaurant) start over. */
export function usePaginated(fetchPage, key) {
  const [state, setState] = useState({ items: [], page: 0, hasMore: false, error: null, isLoading: true });
  const request = useRef(0);

  const load = useCallback((page) => {
    const id = ++request.current;
    setState((s) => ({ ...s, isLoading: true, error: null, ...(page === 1 && { items: [] }) }));
    fetchPage(page)
      .then((data) => id === request.current && setState((s) => ({
        items: page === 1 ? data.items : [...s.items, ...data.items],
        page, hasMore: data.hasMore, error: null, isLoading: false,
      })))
      .catch((e) => id === request.current && setState((s) => ({ ...s, error: errorMessage(e), isLoading: false })));
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => load(1), [load]);
  return { ...state, loadMore: () => load(state.page + 1), retry: () => load(state.page + 1) };
}
