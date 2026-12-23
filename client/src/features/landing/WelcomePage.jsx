import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLogout } from '../../components/layout/useLogout.js';
import Logo from '../../components/ui/Logo.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import PlateArt from './PlateArt.jsx';
import Highlights from './sections/Highlights.jsx';

const greeting = (hour) => (hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening');

/** First screen after login: greets by name, then leads into the app. */
export default function WelcomePage() {
  const { user } = useAuth();
  const logout = useLogout();
  const isOwner = user.role === 'restaurant';

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#6d0f1f_0%,#0c0909_60%)]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Logo />
        <button type="button" className="btn-ghost" onClick={() => logout()}>Log out</button>
      </header>
      <main className="mx-auto max-w-6xl px-4 pb-16 text-center md:px-6">
        <PlateArt className="float mx-auto w-56 md:w-72" />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-gold">{greeting(new Date().getHours())}</p>
          <h1 className="mt-3 break-words text-5xl md:text-7xl">Welcome , <em className="text-gold-light">{user.firstName}</em></h1>
          <h2 className="mt-3 font-display text-2xl italic text-gold-light/90 md:text-3xl">Discover something worth tasting</h2>
          <p className="mx-auto mt-4 max-w-md text-cream/65">
            {isOwner ? 'Your kitchen is open. Keep your guests up to date.' : 'What are you in the mood for today?'}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {isOwner && <Link to="/dashboard" className="btn-gold px-8 py-3 text-base">Open my dashboard</Link>}
            <Link to="/feed" className={`${isOwner ? 'btn-ghost' : 'btn-gold'} px-8 py-3 text-base`}>View home feed →</Link>
          </div>
        </motion.div>
        <div className="mt-16"><Highlights linked /></div>
      </main>
    </div>
  );
}
