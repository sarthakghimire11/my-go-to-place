import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { restaurantsApi } from '../../api/restaurants.api.js';
import LoadMore from '../../components/ui/LoadMore.jsx';
import Masonry from '../../components/ui/Masonry.jsx';
import PhotoTile from '../../components/ui/PhotoTile.jsx';
import { EmptyState } from '../../components/ui/States.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { usePaginated } from '../../hooks/usePaginated.js';
import Hero from '../landing/sections/Hero.jsx';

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
      {user && (
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="feed-welcome mb-9 overflow-hidden rounded-3xl border border-gold/25 px-6 py-7 md:px-9 md:py-8">
          <div className="relative z-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-gold/75">A table is waiting somewhere</p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-cream md:text-5xl">Good to see you, <em className="text-gold-light">{user.firstName}</em>.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-cream/65 md:text-base">Follow your cravings. Find a new favourite. Let the next great meal find its way to you.</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/25 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" /> Fresh finds, served daily</div>
          </div>
          <span aria-hidden="true" className="welcome-orbit">MG</span>
        </motion.section>
      )}

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.32em] text-gold/60">The good stuff</p>
          <h2 className="font-display text-3xl md:text-4xl">{user ? 'Your flavour journal' : 'On the table today'}</h2>
          <p className="mt-2 text-sm text-cream/45">A collection of places, plates and little discoveries.</p>
        </div>
        <span className="rounded-full border border-gold/25 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-gold/75">Explore · Save · Savour</span>
      </div>
      <Masonry items={feed.items} getImage={(r) => r.image}
        renderItem={(r) => <PhotoTile key={r.id} image={r.image} alt={r.name} caption={r.name} onClick={() => open(r.id)} />} />
      {!feed.isLoading && !feed.error && feed.items.length === 0 && <EmptyState title="The table is still being set">Be the first to bring a little flavour to the feed.</EmptyState>}
      <LoadMore list={feed} />
    </>
  );
}
