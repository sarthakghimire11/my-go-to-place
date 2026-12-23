import { useState } from 'react';
import { ownerApi } from '../../../api/owner.api.js';
import Spinner from '../../../components/ui/Spinner.jsx';
import { ErrorState } from '../../../components/ui/States.jsx';
import { useFetch } from '../../../hooks/useFetch.js';
import { fullName, hourLabel } from '../../../utils/format.js';
import { useAction } from '../shared/useAction.js';

const NEXT = { booked: ['seated', 'completed', 'cancelled'], seated: ['completed'] };

export default function BookingList({ version, onChange }) {
  const [date, setDate] = useState('');
  const bookings = useFetch(() => ownerApi.reservations(date), [date, version]);
  const { run, busy } = useAction();

  const setStatus = async (id, status) => {
    await run(() => ownerApi.setStatus(id, status), `Marked ${status}`);
    bookings.reload();
    onChange();
  };

  return (
    <section className="card p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl text-gold">Reservations</h2>
        <input type="date" aria-label="Filter by date" className="input w-auto" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      {bookings.error && <ErrorState message={bookings.error} onRetry={bookings.reload} />}
      {!bookings.data && !bookings.error && <Spinner />}
      {bookings.data && !bookings.data.items.length && <p className="text-sm text-cream/55">No reservations.</p>}
      <ul className="divide-y divide-gold/10">
        {bookings.data?.items.map((r) => (
          <li key={r._id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
            <span><strong>{fullName(r.customer)}</strong> · {r.date} {hourLabel(r.hour)} · {r.tableLabel} · {r.partySize} guests · {r.customer?.phone || 'no phone'}</span>
            <span className="flex items-center gap-2">
              <span className="text-xs uppercase text-gold">{r.status}</span>
              {NEXT[r.status]?.map((s) => <button key={s} type="button" disabled={busy} className="chip" onClick={() => setStatus(r._id, s)}>{s}</button>)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
