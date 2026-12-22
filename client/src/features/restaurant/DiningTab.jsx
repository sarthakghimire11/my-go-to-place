import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { restaurantsApi } from '../../api/restaurants.api.js';
import { errorMessage } from '../../api/client.js';
import Field from '../../components/ui/Field.jsx';
import Spinner from '../../components/ui/Spinner.jsx';
import { ErrorState } from '../../components/ui/States.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { useFetch } from '../../hooks/useFetch.js';
import { hourLabel, localDate } from '../../utils/format.js';
import FloorPlan from './FloorPlan.jsx';

export default function DiningTab() {
  const { restaurant } = useOutletContext();
  const { user } = useAuth();
  const toast = useToast();
  const hours = useMemo(() => Array.from(
    { length: restaurant.closeHour - restaurant.openHour }, (_, i) => restaurant.openHour + i), [restaurant]);

  const [date, setDate] = useState(localDate(1));
  const [hour, setHour] = useState(hours.includes(19) ? 19 : hours[0]);
  const [party, setParty] = useState(2);
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const floor = useFetch(() => restaurantsApi.tables(restaurant.id, { date, hour }), [restaurant.id, date, hour]);
  const canBook = user.role === 'customer';

  function change(setter, value) {
    setter(value);
    setSelected(null);
  }

  async function book() {
    setBusy(true);
    try {
      await restaurantsApi.book({ tableId: selected._id, date, hour, partySize: party });
      toast.success(`Table ${selected.label} is yours at ${hourLabel(hour)}`);
      setSelected(null);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
      floor.reload();
    }
  }

  return (
    <div className="space-y-5">
      <div className="card grid gap-4 p-4 sm:grid-cols-3">
        <Field label="Date" type="date" value={date} min={localDate()} max={localDate(30)} onChange={(e) => e.target.value && change(setDate, e.target.value)} />
        <Field label="Time" as="select" value={hour} onChange={(e) => change(setHour, Number(e.target.value))}>
          {hours.map((h) => <option key={h} value={h}>{hourLabel(h)}</option>)}
        </Field>
        <Field label="Guests" type="number" min={1} max={20} value={party} onChange={(e) => setParty(Number(e.target.value))} />
      </div>

      {floor.error && <ErrorState message={floor.error} onRetry={floor.reload} />}
      {!floor.data && !floor.error && <Spinner />}
      {floor.data && <FloorPlan tables={floor.data.items} selectedId={selected?._id} onSelect={canBook ? setSelected : undefined} />}

      {!canBook && <p className="text-sm text-cream/55">Log in with a customer account to reserve a table.</p>}
      {selected && (
        <div className="card sticky bottom-20 flex flex-wrap items-center justify-between gap-3 border-gold bg-ink-700 p-4 md:bottom-4">
          <p>Table <strong className="text-gold">{selected.label}</strong> · {selected.seats} seats · {hourLabel(hour)}</p>
          <button type="button" className="btn-gold" onClick={book} disabled={busy || party < 1 || party > selected.seats}>
            {party > selected.seats ? 'Too many guests for this table' : 'Reserve table'}
          </button>
        </div>
      )}
    </div>
  );
}
