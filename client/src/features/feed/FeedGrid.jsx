import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { restaurantsApi } from '../../api/restaurants.api.js';
import LoadMore from '../../components/ui/LoadMore.jsx';
import { EmptyState } from '../../components/ui/States.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { usePaginated } from '../../hooks/usePaginated.js';
import RestaurantTile from './RestaurantTile.jsx';

export default function FeedGrid() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  // A new seed per visit gives a new order; "Show more" keeps using the same one.
  const [seed] = useState(() => Math.floor(Math.random() * 1_000_000_000));
  const feed = usePaginated((page) => restaurantsApi.feed(page, seed), seed);

  function open(id) {
    const target = `/restaurants/${id}`;
    if (user) return navigate(target);
    toast.success('Log in to see this restaurant');
    return navigate('/login', { state: { from: target } });
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {feed.items.map((r) => <RestaurantTile key={r.id} restaurant={r} onOpen={open} />)}
      </div>
      {!feed.isLoading && !feed.error && feed.items.length === 0 && (
        <EmptyState title="No restaurants yet">Be the first to list one.</EmptyState>
      )}
      <LoadMore list={feed} />
    </>
  );
}
