import { hourLabel } from '../../../utils/format.js';

export default function ReserveBar({ table, slot, busy, onReserve }) {
  const tooMany = slot.party > table.seats;
  return (
    <div className="card sticky bottom-20 flex flex-wrap items-center justify-between gap-3 border-gold bg-ink-700 p-4 md:bottom-4">
      <p>Table <strong className="text-gold">{table.label}</strong> · {table.seats} seats · {hourLabel(slot.hour)}</p>
      <button type="button" className="btn-gold" onClick={onReserve} disabled={busy || slot.party < 1 || tooMany}>
        {tooMany ? 'Too many guests for this table' : 'Reserve table'}
      </button>
    </div>
  );
}
