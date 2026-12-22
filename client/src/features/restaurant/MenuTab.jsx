import { useOutletContext } from 'react-router-dom';
import { restaurantsApi } from '../../api/restaurants.api.js';
import Spinner from '../../components/ui/Spinner.jsx';
import { ErrorState } from '../../components/ui/States.jsx';
import { useFetch } from '../../hooks/useFetch.js';
import MenuBook from './MenuBook.jsx';

export default function MenuTab() {
  const { restaurant } = useOutletContext();
  const menu = useFetch(() => restaurantsApi.menu(restaurant.id), [restaurant.id]);
  if (menu.error) return <ErrorState message={menu.error} onRetry={menu.reload} />;
  if (!menu.data) return <Spinner />;
  return <MenuBook items={menu.data.items} />;
}
