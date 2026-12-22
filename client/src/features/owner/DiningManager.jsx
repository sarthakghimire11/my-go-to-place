import { useState } from 'react';
import { ownerApi } from '../../api/owner.api.js';
import Spinner from '../../components/ui/Spinner.jsx';
import { ErrorState } from '../../components/ui/States.jsx';
import { useFetch } from '../../hooks/useFetch.js';
import FloorPlan from '../restaurant/FloorPlan.jsx';
import BookingList from './BookingList.jsx';
import TableForm from './TableForm.jsx';
import { useAction } from './useAction.js';

export default function DiningManager() {
  const tables = useFetch(ownerApi.tables, []);
  const [selected, setSelected] = useState(null);
  const { run, busy } = useAction();

  async function remove() {
    if (!window.confirm(`Delete table ${selected.label}?`)) return;
    if (await run(() => ownerApi.deleteTable(selected._id), 'Table removed')) {
      setSelected(null);
      tables.reload();
    }
  }

  return (
    <div className="space-y-5">
      <TableForm onSaved={tables.reload} />
      {tables.error && <ErrorState message={tables.error} onRetry={tables.reload} />}
      {!tables.data && !tables.error && <Spinner />}
      {tables.data && <FloorPlan tables={tables.data.items} selectedId={selected?._id} onSelect={setSelected} />}
      {selected && <button type="button" className="btn-maroon" disabled={busy} onClick={remove}>Delete table {selected.label}</button>}
      <BookingList />
    </div>
  );
}
