import { ownerApi } from '../../../api/owner.api.js';
import { useAction } from '../shared/useAction.js';

export default function TableActions({ table, onDone }) {
  const { run, busy } = useAction();
  const taken = table.status === 'occupied';

  const setOccupied = async () => {
    await run(() => ownerApi.setOccupied(table._id, !taken), `Table ${table.label} ${taken ? 'freed' : 'marked occupied'}`);
    onDone();
  };
  const remove = async () => {
    if (window.confirm(`Delete table ${table.label}?`) && await run(() => ownerApi.deleteTable(table._id), 'Table removed')) onDone();
  };

  return (
    <div className="card flex flex-wrap items-center gap-3 border-gold p-4">
      <p className="mr-auto">Table <strong className="text-gold">{table.label}</strong> · {table.seats} seats · {table.status}</p>
      <button type="button" className="btn-gold" disabled={busy} onClick={setOccupied}>{taken ? 'Free this table' : 'Mark occupied'}</button>
      <button type="button" className="btn-ghost" disabled={busy} onClick={remove}>Delete</button>
    </div>
  );
}
