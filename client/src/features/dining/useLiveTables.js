import { restaurantsApi } from '../../api/restaurants.api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { useTableUpdates } from '../../realtime/useTableUpdates.js';

/** Table list for one time (or "now" when params are empty), refreshed live. */
export function useLiveTables(restaurantId, params = {}) {
  const floor = useFetch(() => restaurantsApi.tables(restaurantId, params), [restaurantId, params.date, params.hour]);
  const live = useTableUpdates(restaurantId, floor.reload);
  return { ...floor, live };
}
