import { restaurantsApi } from '../../api/restaurants.api.js';
import { errorMessage } from '../../api/client.js';
import Spinner from '../../components/ui/Spinner.jsx';
import { EmptyState, ErrorState } from '../../components/ui/States.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { useFetch } from '../../hooks/useFetch.js';
import { hourLabel } from '../../utils/format.js';

export default function MyReservations() {
  const toast = useToast();
  const list = useFetch(restaurantsApi.myReservations, []);

  async function cancel(id) {
    if (!window.confirm('Cancel this reservation?')) return;
    try {
      await restaurantsApi.cancelReservation(id);
    } catch (error) {
      toast.error(errorMessage(error));
    }
    list.reload();
  }

  if (list.error) return <ErrorState message={list.error} onRetry={list.reload} />;
  if (!list.data) return <Spinner />;
  if (!list.data.items.length) return <EmptyState title="No reservations yet" />;

  return (
    <ul className="space-y-3">
      {list.data.items.map((r) => (
        <li key={r._id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
          <div>
            <p className="font-display text-xl">{r.restaurant?.name}</p>
            <p className="text-sm text-cream/60">{r.date} · {hourLabel(r.hour)} · Table {r.tableLabel} · {r.partySize} guests</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-gold">{r.status}</span>
            {r.status === 'booked' && <button type="button" className="btn-ghost" onClick={() => cancel(r._id)}>Cancel</button>}
          </div>
        </li>
      ))}
    </ul>
  );
}
