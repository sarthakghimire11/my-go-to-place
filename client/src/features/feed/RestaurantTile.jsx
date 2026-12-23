import { motion } from 'framer-motion';

/** Every tile has the same 4:5 frame, whatever shape the photo is. */
export default function RestaurantTile({ restaurant, onOpen }) {
  return (
    <motion.button type="button" onClick={() => onOpen(restaurant.id)} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-gold/15 bg-ink-700 text-left transition hover:border-gold">
      <img src={restaurant.image.url} alt={restaurant.name} loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-12">
        <span className="line-clamp-2 font-display text-xl italic">{restaurant.name}</span>
      </span>
    </motion.button>
  );
}
