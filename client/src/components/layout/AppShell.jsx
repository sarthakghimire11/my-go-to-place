import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Logo from '../ui/Logo.jsx';
import NavIcon from './NavIcon.jsx';
import { NAV_ITEMS } from './navItems.js';

/** Guests get a top bar. Signed-in users also get the sticky navigation on the right. */
export default function AppShell() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function leave() {
    await signOut();
    navigate('/');
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-gold/15 bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-3">
          <Logo />
          <div className="flex items-center gap-2">
            {user?.role === 'restaurant' && <Link to="/dashboard" className="btn-gold">Dashboard</Link>}
            {user ? (
              <button type="button" onClick={leave} className="btn-ghost">Log out</button>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">Log in</Link>
                <Link to="/register/customer" className="btn-gold">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px] gap-6 px-4 pb-24 md:pb-10">
        <main className="min-w-0 flex-1 pt-6"><Outlet /></main>

        {user && (
          <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/20 bg-ink-800 md:sticky md:top-20 md:mt-6 md:h-fit md:w-52 md:shrink-0 md:rounded-2xl md:border md:p-3">
            <p className="hidden truncate px-3 pb-3 pt-1 font-display text-lg text-gold md:block">Hi, {user.firstName}</p>
            <ul className="flex justify-around md:block md:space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.to === '/'}
                    className={({ isActive }) => `flex flex-col items-center gap-1 rounded-xl px-3 py-2 text-xs md:flex-row md:gap-3 md:text-sm ${isActive ? 'bg-maroon text-cream' : 'text-cream/60 hover:text-gold'}`}>
                    <NavIcon path={item.icon} />
                    <span className="md:hidden">{item.short}</span>
                    <span className="hidden md:inline">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}
