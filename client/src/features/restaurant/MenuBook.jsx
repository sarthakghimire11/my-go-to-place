import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { EmptyState } from '../../components/ui/States.jsx';
import { MENU_CATEGORIES } from '../../utils/constants.js';
import { price } from '../../utils/format.js';

/** The printed-menu view. `renderActions` lets the owner dashboard reuse it. */
export default function MenuBook({ items, renderActions }) {
  const [selected, setSelected] = useState(null);
  const categories = MENU_CATEGORIES.filter((c) => items.some((i) => i.category === c));
  const category = categories.includes(selected) ? selected : categories[0];

  if (!items.length) return <EmptyState title="The menu is being written" />;

  return (
    <div className="rounded-3xl border-2 border-gold/50 bg-gradient-to-b from-maroon-dark to-ink p-2">
      <div className="rounded-2xl border border-gold/25 px-4 py-8 md:px-10">
        <p className="text-center text-xs uppercase tracking-[0.5em] text-gold">✦ Menu ✦</p>
        <div className="my-6 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={c === category} onClick={() => setSelected(c)}
              className={c === category ? 'chip-active' : 'chip'}>{c}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.ul key={category} initial={{ opacity: 0, rotateY: -12 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0 }}
            className="grid gap-x-10 gap-y-7 lg:grid-cols-2">
            {items.filter((i) => i.category === category).map((item, index) => (
              <motion.li key={item._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}
                className={`flex gap-4 ${item.isAvailable ? '' : 'opacity-50'}`}>
                {item.image?.url && <img src={item.image.url} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-full border border-gold object-cover" />}
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-2xl">{item.name}</h3>
                    <span className="flex-1 border-b border-dotted border-gold/40" />
                    <span className="font-display text-xl text-gold-light">{price(item.price)}</span>
                  </div>
                  <p className="text-sm text-cream/55">{item.description}</p>
                  {item.isSignature && <span className="text-xs font-bold uppercase tracking-widest text-gold">★ Signature</span>}
                  {!item.isAvailable && <span className="ml-2 text-xs uppercase">Sold out</span>}
                  {renderActions?.(item)}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
