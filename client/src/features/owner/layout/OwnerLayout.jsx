import { Link, Outlet } from 'react-router-dom';
import { ownerApi } from '../../../api/owner.api.js';
import Spinner from '../../../components/ui/Spinner.jsx';
import { ErrorState } from '../../../components/ui/States.jsx';
import { useFetch } from '../../../hooks/useFetch.js';

export default function OwnerLayout() {
  const profile = useFetch(ownerApi.profile, []);
  if (profile.error) return <ErrorState message={profile.error} onRetry={profile.reload} />;
  if (!profile.data) return <Spinner />;

  return (
    <>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-gold/20 bg-gradient-to-r from-maroon-dark to-ink-800 p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Dashboard</p>
          <h1 className="text-4xl">{profile.data.name}</h1>
        </div>
        <Link className="btn-ghost" to={`/restaurants/${profile.data.id}`}>View public page</Link>
      </header>
      <Outlet context={{ restaurant: profile.data, reloadProfile: profile.reload }} />
    </>
  );
}
