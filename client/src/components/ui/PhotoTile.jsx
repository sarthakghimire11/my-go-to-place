import { motion } from 'framer-motion';

export default function PhotoTile({ image, alt, caption, onClick, badge }) {
  return (
    <motion.button type="button" onClick={onClick} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
      className="group relative block w-full overflow-hidden rounded-2xl bg-ink-700">
      {image?.url && (
        <img src={image.url} alt={alt} width={image.width} height={image.height} loading="lazy"
          className="block h-auto w-full transition duration-500 group-hover:scale-105" />
      )}
      {badge && <span className="absolute right-3 top-3 rounded-full bg-maroon px-3 py-1 text-xs font-bold uppercase">{badge}</span>}
      {caption && (
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-10 text-left font-display text-xl italic">
          {caption}
        </span>
      )}
    </motion.button>
  );
}
