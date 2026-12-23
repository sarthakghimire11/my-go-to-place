import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Logo from '../ui/Logo.jsx';
import NavIcon from './NavIcon.jsx';
import { navItemsFor } from './navItems.js';
export default function AppShell() {
  const { user, signOut } = useAuth();
  const NAV_ITEMS = navItemsFor(user?.role);
  const navigate = useNavigate();

  async function leave() {
    await signOut();
    navigate('/');
  }

  return (
    <div className="min-h-screen">
      {user && (
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-gold/15 bg-[#100b0c] md:flex">
          <div className="border-b border-gold/15 px-7 py-7"><Logo /></div>
          <div className="px-5 pt-8">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.32em] text-gold/55">Your space</p>
            <nav aria-label="Main navigation">
              <ul className="space-y-2">
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.to}>
                    <NavLink to={item.to} end={item.to === '/'}
                      className={({ isActive }) => `group relative flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition-all duration-300 ${isActive ? 'border-gold/35 bg-gradient-to-r from-maroon/70 to-maroon/20 text-cream shadow-[0_8px_30px_rgba(109,15,31,0.16)]' : 'border-transparent text-cream/55 hover:border-gold/15 hover:bg-white/[0.035] hover:text-gold'}`}>
                      <span className="text-[10px] tracking-widest text-gold/45">0{index + 1}</span>
                      <NavIcon path={item.icon} />
                      <span className="font-medium tracking-wide">{item.label}</span>
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-gold opacity-0 transition group-[.active]:opacity-100" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="mt-auto border-t border-gold/15 px-6 py-6">
            <p className="text-[10px] uppercase tracking-[0.28em] text-cream/35">A little more delicious</p>
            <p className="mt-2 font-display text-xl italic text-gold-light">Every place has a story.</p>
          </div>
        </aside>
      )}

      <header className={`sticky top-0 z-30 border-b border-gold/15 bg-ink/90 backdrop-blur ${user ? 'md:ml-64' : ''}`}>
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div className="md:hidden"><Logo /></div>
          <div className="hidden text-xs uppercase tracking-[0.28em] text-cream/35 md:block">Discover something worth tasting</div>
          <div className="flex items-center gap-2">
            {user?.role === 'restaurant' && <Link to="/dashboard" className="btn-gold">Dashboard</Link>}
            {user ? <button type="button" onClick={leave} className="btn-ghost">Log out</button> : <><Link to="/login" className="btn-ghost">Log in</Link><Link to="/register/customer" className="btn-gold">Sign up</Link></>}
          </div>
        </div>
      </header>

      <div className={`mx-auto max-w-[1500px] px-4 pb-24 md:px-8 md:pb-10 ${user ? 'md:ml-64' : ''}`}>
        <main className="min-w-0 pt-6 md:pt-8"><Outlet /></main>
      </div>

      {user && (
        <nav aria-label="Mobile main navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/20 bg-[#100b0c]/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl md:hidden">
          <ul className="flex justify-around">
            {navItemsFor(user?.role).map((item) => <li key={item.to} className="flex-1"><NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => `flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10px] transition ${isActive ? 'text-gold' : 'text-cream/55'}`}><NavIcon path={item.icon} /><span>{item.short}</span></NavLink></li>)}
          </ul>
        </nav>
      )}
    </div>
  );
}
