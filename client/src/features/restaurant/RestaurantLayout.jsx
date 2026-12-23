import { Link, NavLink, Outlet, useParams } from 'react-router-dom';
import { restaurantsApi } from '../../api/restaurants.api.js';
import Spinner from '../../components/ui/Spinner.jsx';
import { ErrorState } from '../../components/ui/States.jsx';
import { useFetch } from '../../hooks/useFetch.js';

const TABS = [['', 'Posts'], ['menu', 'Menu'], ['dine-in', 'Dine-in'], ['about', 'About']];

export default function RestaurantLayout() {
  const { id } = useParams();
  const { data: restaurant, error, isLoading, reload } = useFetch(() => restaurantsApi.profile(id), [id]);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (isLoading || restaurant?.id !== id) return <Spinner />;

  return (
    <>
      <Link to="/feed" className="text-sm text-gold">← Back to feed</Link>
      <header className="mt-4 flex flex-col items-center gap-5 rounded-3xl border border-gold/20 bg-gradient-to-r from-maroon-dark to-ink-800 p-6 text-center sm:flex-row sm:text-left">
        <img src={restaurant.logo?.url} alt={`${restaurant.name} logo`} className="h-28 w-28 rounded-full border-2 border-gold object-cover" />
        <div>
          <h1 className="text-4xl md:text-5xl">{restaurant.name}</h1>
          <p className="mt-1 text-cream/70">{restaurant.bio || 'Welcome to our table.'}</p>
          <p className="mt-2 text-xs uppercase tracking-widest text-gold">{restaurant.cuisines.join(' · ')}</p>
        </div>
      </header>
      <nav aria-label="Restaurant" className="my-6 flex gap-1 overflow-x-auto border-b border-gold/15">
        {TABS.map(([path, label]) => (
          <NavLink key={label} to={path} end
            className={({ isActive }) => `whitespace-nowrap border-b-2 px-5 py-3 text-sm font-semibold ${isActive ? 'border-gold text-gold' : 'border-transparent text-cream/55'}`}>
            {label}
          </NavLink>
        ))}
      </nav>
      <Outlet context={{ restaurant }} />
    </>
  );
}
