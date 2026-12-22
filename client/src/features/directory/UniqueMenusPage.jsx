import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { restaurantsApi } from '../../api/restaurants.api.js';
import LoadMore from '../../components/ui/LoadMore.jsx';
import { EmptyState } from '../../components/ui/States.jsx';
import { usePaginated } from '../../hooks/usePaginated.js';
import { price } from '../../utils/format.js';

export default function UniqueMenusPage() {
  const dishes = usePaginated(restaurantsApi.signatureDishes, 'signature');
  return (
    <>
      <h1 className="text-4xl">Unique menus</h1>
      <p className="mb-6 text-sm text-cream/60">Signature dishes you will only find at these places.</p>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dishes.items.map((d) => (
          <motion.li key={d._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Link to={`/restaurants/${d.restaurant._id}/menu`} className="card group block overflow-hidden hover:border-gold">
              {d.image?.url && <img src={d.image.url} alt={d.name} loading="lazy" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />}
              <div className="relative bg-ink-800 p-4">
                <p className="text-xs uppercase tracking-widest text-gold">{d.restaurant.name}</p>
                <h2 className="text-2xl">{d.name}</h2>
                <p className="text-sm text-cream/55">{d.description}</p>
                <p className="mt-2 font-display text-xl text-gold-light">{price(d.price)}</p>
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
      {!dishes.isLoading && !dishes.error && dishes.items.length === 0 && <EmptyState title="No signature dishes yet" />}
      <LoadMore list={dishes} />
    </>
  );
}
