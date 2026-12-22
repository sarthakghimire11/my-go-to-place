import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PlateArt from './PlateArt.jsx';

export default function Hero() {
  return (
    <section className="relative mb-12 overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-maroon-dark via-ink to-ink">
      <div className="grid items-center gap-6 px-6 py-10 md:grid-cols-[3fr_2fr] md:px-12 md:py-16">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Kathmandu Valley and beyond</p>
          <h1 className="mt-4 text-5xl leading-[0.95] md:text-7xl">
            Find the place<br /><em className="text-gold-light">worth going to.</em>
          </h1>
          <p className="mt-5 max-w-md text-cream/65">See what restaurants are cooking, read their menus and reserve your own table.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register/customer" className="btn-gold">Start exploring</Link>
            <Link to="/register/restaurant" className="btn-ghost">List your restaurant</Link>
          </div>
        </motion.div>
        <PlateArt className="float mx-auto w-full max-w-sm" />
      </div>
    </section>
  );
}
