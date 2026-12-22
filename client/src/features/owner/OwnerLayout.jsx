import { Link, NavLink, Outlet } from 'react-router-dom';
import { ownerApi } from '../../api/owner.api.js';
import Logo from '../../components/ui/Logo.jsx';
import Spinner from '../../components/ui/Spinner.jsx';
import { ErrorState } from '../../components/ui/States.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useFetch } from '../../hooks/useFetch.js';

const TABS = [['/dashboard', 'Posts'], ['/dashboard/menu', 'Menu'], ['/dashboard/dining', 'Dining'], ['/dashboard/about', 'About']];

export default function OwnerLayout() {
  const { signOut } = useAuth();
  const profile = useFetch(ownerApi.profile, []);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <header className="flex flex-wrap items-center justify-between gap-3 py-4">
        <Logo />
        <div className="flex gap-2">
          {profile.data && <Link className="btn-ghost" to={`/restaurants/${profile.data.id}`}>View public page</Link>}
          <button type="button" className="btn-ghost" onClick={signOut}>Log out</button>
        </div>
      </header>
      <nav aria-label="Dashboard" className="mb-6 flex gap-2 overflow-x-auto rounded-2xl border border-gold/20 bg-ink-800 p-2">
        {TABS.map(([to, label]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => `rounded-xl px-5 py-2 text-sm font-semibold ${isActive ? 'bg-maroon text-cream' : 'text-cream/60'}`}>{label}</NavLink>
        ))}
      </nav>
      {profile.error && <ErrorState message={profile.error} onRetry={profile.reload} />}
      {!profile.data && !profile.error && <Spinner />}
      {profile.data && <Outlet context={{ restaurant: profile.data, reloadProfile: profile.reload }} />}
    </div>
  );
}
