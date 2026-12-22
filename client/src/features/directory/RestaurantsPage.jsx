import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { restaurantsApi } from '../../api/restaurants.api.js';
import LoadMore from '../../components/ui/LoadMore.jsx';
import { EmptyState } from '../../components/ui/States.jsx';
import { usePaginated } from '../../hooks/usePaginated.js';

export default function RestaurantsPage() {
  const [input, setInput] = useState('');
  const [q, setQ] = useState('');
  const list = usePaginated((page) => restaurantsApi.search({ page, q: q || undefined }), q);

  // Wait for a pause in typing before calling the API.
  useEffect(() => {
    const timer = setTimeout(() => setQ(input.trim()), 300);
    return () => clearTimeout(timer);
  }, [input]);

  return (
    <>
      <h1 className="text-4xl">Restaurants</h1>
      <input className="input my-5 max-w-md" type="search" maxLength={60} aria-label="Search restaurants"
        placeholder="Search by name, cuisine or area" value={input} onChange={(e) => setInput(e.target.value)} />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.items.map((r) => (
          <li key={r.id}>
            <Link to={`/restaurants/${r.id}`} className="card flex gap-4 p-4 transition hover:border-gold">
              <img src={r.logo?.url} alt="" loading="lazy" className="h-20 w-20 rounded-full border border-gold object-cover" />
              <span className="min-w-0">
                <span className="block font-display text-2xl">{r.name}</span>
                <span className="block truncate text-xs text-gold">{r.cuisines.join(' · ')}</span>
                <span className="block truncate text-sm text-cream/55">{r.address}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {!list.isLoading && !list.error && list.items.length === 0 && <EmptyState title="Nothing matched your search" />}
      <LoadMore list={list} />
    </>
  );
}
