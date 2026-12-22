import { useNavigate } from 'react-router-dom';
import { restaurantsApi } from '../../api/restaurants.api.js';
import LoadMore from '../../components/ui/LoadMore.jsx';
import Masonry from '../../components/ui/Masonry.jsx';
import PhotoTile from '../../components/ui/PhotoTile.jsx';
import { EmptyState } from '../../components/ui/States.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { usePaginated } from '../../hooks/usePaginated.js';
import Hero from './Hero.jsx';

export default function FeedPage() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const feed = usePaginated(restaurantsApi.feed, 'feed');

  function open(id) {
    const target = `/restaurants/${id}`;
    if (user) return navigate(target);
    toast.success('Log in to see this restaurant');
    return navigate('/login', { state: { from: target } });
  }

  return (
    <>
      {!user && <Hero />}
      <h2 className="mb-5 text-4xl">{user ? 'Your home feed' : 'On the table today'}</h2>
      <Masonry items={feed.items} getImage={(r) => r.image}
        renderItem={(r) => <PhotoTile key={r.id} image={r.image} alt={r.name} caption={r.name} onClick={() => open(r.id)} />} />
      {!feed.isLoading && !feed.error && feed.items.length === 0 && (
        <EmptyState title="No restaurants yet">Be the first to list one.</EmptyState>
      )}
      <LoadMore list={feed} />
    </>
  );
}
