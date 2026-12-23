import { motion } from 'framer-motion';
import Logo from '../../../components/ui/Logo.jsx';
import PlateArt from '../../landing/PlateArt.jsx';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[2fr_3fr]">
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-maroon-dark via-ink to-ink lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-between p-10">
          <Logo />
          <PlateArt className="float mx-auto w-full max-w-md" />
          <p className="font-display text-4xl italic text-gold-light">Every table has a story.</p>
        </div>
      </aside>
      <main className="flex items-center justify-center px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
          <div className="mb-6 lg:hidden"><Logo /></div>
          <h1 className="text-4xl">{title}</h1>
          {subtitle && <p className="mb-6 mt-1 text-sm text-cream/60">{subtitle}</p>}
          {children}
        </motion.div>
      </main>
    </div>
  );
}
