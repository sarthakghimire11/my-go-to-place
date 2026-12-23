
import { motion } from 'framer-motion';

export default function PhotoTile({ image, alt, caption, onClick, badge }) {
  return (
    <motion.button type="button" onClick={onClick} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -5 }} whileTap={{ scale: 0.985 }}
      className="photo-tile group relative block w-full overflow-hidden rounded-[1.35rem] border border-gold/15 bg-ink-700 text-left shadow-[0_12px_35px_rgba(0,0,0,0.16)] transition duration-500 hover:border-gold/50 hover:shadow-[0_18px_45px_rgba(0,0,0,0.35)]">
      {image?.url ? <img src={image.url} alt={alt} width={image.width} height={image.height} loading="lazy" className="block h-auto w-full transition duration-700 ease-out group-hover:scale-[1.045]" /> : <div className="aspect-[4/5] bg-gradient-to-br from-maroon-dark via-ink-700 to-ink" />}
      <span className="pointer-events-none absolute inset-2 rounded-[1rem] border border-white/0 transition duration-500 group-hover:border-white/35" />
      {badge && <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-ink/70 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-gold-light backdrop-blur-md">{badge}</span>}
      {caption && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent p-5 pt-16 text-left"><span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.28em] text-gold-light/85">A place to discover</span><span className="block font-display text-2xl italic leading-tight text-white drop-shadow-md">{caption}</span><span className="mt-3 inline-flex translate-y-2 items-center gap-2 border-b border-gold/70 pb-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-light opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">Explore this place <span aria-hidden="true">↗</span></span></span>}
    </motion.button>
  );
}