import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Logo from '../ui/Logo.jsx';
import NavIcon from './NavIcon.jsx';
import { navItemsFor } from './navItems.js';
import { useLogout } from './useLogout.js';

/** Desktop navigation: full height, flush with the right edge of the screen. */
export default function Sidebar() {
  const { user } = useAuth();
  const logout = useLogout();

  return (
    <aside className="fixed inset-y-0 right-0 z-30 hidden w-64 flex-col border-l border-gold/25 bg-gradient-to-b from-maroon-dark via-ink-800 to-ink md:flex">
      <div className="border-b border-gold/15 px-5 py-5"><Logo /></div>
      <nav aria-label="Main" className="flex-1 overflow-y-auto py-4">
        <ul>
          {navItemsFor(user.role).map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end
                className={({ isActive }) => `flex items-center gap-4 border-r-4 px-6 py-3.5 text-sm font-semibold tracking-wide transition ${isActive ? 'border-gold bg-maroon/60 text-gold-light' : 'border-transparent text-cream/65 hover:bg-white/5 hover:text-gold'}`}>
                <NavIcon path={link.icon} />{link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t border-gold/15 p-5">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold font-display text-xl text-ink">{user.firstName[0]}</span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{user.firstName} {user.lastName}</span>
            <span className="block truncate text-xs text-cream/45">{user.email}</span>
          </span>
        </div>
        <button type="button" className="btn-ghost w-full" onClick={() => logout()}>Log out</button>
      </div>
    </aside>
  );
}
