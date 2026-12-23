import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Logo from '../ui/Logo.jsx';
import NavIcon from './NavIcon.jsx';
import { navItemsFor } from './navItems.js';
import { useLogout } from './useLogout.js';

export default function MobileNav() {
  const { user } = useAuth();
  const logout = useLogout();
  return (
    <div className="md:hidden">
      <header className="flex items-center justify-between border-b border-gold/15 px-4 py-3">
        <Logo />
        <button type="button" className="btn-ghost" onClick={() => logout()}>Log out</button>
      </header>
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 flex overflow-x-auto border-t border-gold/25 bg-ink-800">
        {navItemsFor(user.role).map((link) => (
          <NavLink key={link.to} to={link.to} end
            className={({ isActive }) => `flex min-w-[4.5rem] flex-1 flex-col items-center gap-1 py-2 text-[11px] ${isActive ? 'bg-maroon text-gold-light' : 'text-cream/60'}`}>
            <NavIcon path={link.icon} />{link.short}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
