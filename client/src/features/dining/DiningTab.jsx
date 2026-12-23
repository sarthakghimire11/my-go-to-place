import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Spinner from '../../components/ui/Spinner.jsx';
import { ErrorState } from '../../components/ui/States.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { localDate } from '../../utils/format.js';
import LiveBadge from './components/LiveBadge.jsx';
import ReserveBar from './components/ReserveBar.jsx';
import SlotPicker from './components/SlotPicker.jsx';
import FloorPlan from './FloorPlan.jsx';
import { useLiveTables } from './useLiveTables.js';
import { useReservation } from './useReservation.js';

const MODES = [['now', 'Right now'], ['ahead', 'Book ahead']];

export default function DiningTab() {
  const { restaurant } = useOutletContext();
  const { user } = useAuth();
  const hours = useMemo(() => Array.from(
    { length: restaurant.closeHour - restaurant.openHour }, (_, i) => restaurant.openHour + i), [restaurant]);
  const [mode, setMode] = useState('now');
  const [slot, setSlot] = useState({ date: localDate(1), hour: hours.includes(19) ? 19 : hours[0], party: 2 });
  const [selectedId, setSelectedId] = useState(null);

  const ahead = mode === 'ahead';
  const floor = useLiveTables(restaurant.id, ahead ? { date: slot.date, hour: slot.hour } : {});
  const { reserve, busy } = useReservation(() => { setSelectedId(null); floor.reload(); });
  const canBook = ahead && user.role === 'customer';
  // Derived from live data: if someone else takes the table, the choice disappears.
  const selected = floor.data?.items.find((t) => t._id === selectedId && t.status === 'available');

  const change = (changes) => { setSlot((s) => ({ ...s, ...changes })); if (!('party' in changes)) setSelectedId(null); };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {MODES.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={mode === value} className={mode === value ? 'chip-active' : 'chip'}
              onClick={() => { setMode(value); setSelectedId(null); }}>{label}</button>
          ))}
        </div>
        <LiveBadge live={floor.live} />
      </div>
      {ahead && <SlotPicker slot={slot} hours={hours} onChange={change} />}
      {floor.error && <ErrorState message={floor.error} onRetry={floor.reload} />}
      {!floor.data && !floor.error && <Spinner />}
      {floor.data && <FloorPlan tables={floor.data.items} selectedId={selected?._id} onSelect={canBook ? (t) => setSelectedId(t._id) : undefined} />}
      {ahead && user.role !== 'customer' && <p className="text-sm text-cream/55">Log in with a customer account to reserve a table.</p>}
      {canBook && selected && <ReserveBar table={selected} slot={slot} busy={busy} onReserve={() => reserve(selected, slot)} />}
    </div>
  );
}
