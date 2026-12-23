import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ownerApi } from '../../../api/owner.api.js';
import Spinner from '../../../components/ui/Spinner.jsx';
import { ErrorState } from '../../../components/ui/States.jsx';
import { useFetch } from '../../../hooks/useFetch.js';
import { useTableUpdates } from '../../../realtime/useTableUpdates.js';
import LiveBadge from '../../dining/components/LiveBadge.jsx';
import FloorPlan from '../../dining/FloorPlan.jsx';
import BookingList from './BookingList.jsx';
import TableActions from './TableActions.jsx';
import TableForm from './TableForm.jsx';

export default function DiningManager() {
  const { restaurant } = useOutletContext();
  const tables = useFetch(ownerApi.tables, []);
  const [selectedId, setSelectedId] = useState(null);
  const [version, setVersion] = useState(0);
  const live = useTableUpdates(restaurant.id, () => { tables.reload(); setVersion((v) => v + 1); });
  const selected = tables.data?.items.find((t) => t._id === selectedId);

  return (
    <div className="space-y-5">
      <TableForm onSaved={tables.reload} />
      <div className="flex items-center justify-between">
        <h2 className="text-2xl text-gold">Floor right now</h2>
        <LiveBadge live={live} />
      </div>
      {tables.error && <ErrorState message={tables.error} onRetry={tables.reload} />}
      {!tables.data && !tables.error && <Spinner />}
      {tables.data && <FloorPlan tables={tables.data.items} selectedId={selectedId} selectTaken onSelect={(t) => setSelectedId(t._id)} />}
      {selected && <TableActions table={selected} onDone={tables.reload} />}
      <BookingList version={version} onChange={tables.reload} />
    </div>
  );
}
