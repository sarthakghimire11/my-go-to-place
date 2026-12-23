import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import NavIcon from '../../../components/layout/NavIcon.jsx';
import { HIGHLIGHTS } from '../highlights.js';

export default function Highlights({ linked = false }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {HIGHLIGHTS.map((h, i) => {
        const Card = linked ? Link : 'div';
        return (
          <motion.li key={h.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Card {...(linked && { to: h.to })} className="card block h-full bg-gradient-to-br from-maroon-dark/70 to-ink-800 p-6 text-left transition hover:border-gold">
              <span className="inline-flex rounded-full border border-gold/50 p-3 text-gold"><NavIcon path={h.icon} /></span>
              <h3 className="mt-4 text-2xl">{h.title}</h3>
              <p className="mt-1 text-sm text-cream/60">{h.text}</p>
            </Card>
          </motion.li>
        );
      })}
    </ul>
  );
}
