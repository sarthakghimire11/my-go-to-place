import Field from '../../../components/ui/Field.jsx';
import { hourLabel, localDate } from '../../../utils/format.js';

export default function SlotPicker({ slot, hours, onChange }) {
  return (
    <div className="card grid gap-4 p-4 sm:grid-cols-3">
      <Field label="Date" type="date" value={slot.date} min={localDate()} max={localDate(30)}
        onChange={(e) => e.target.value && onChange({ date: e.target.value })} />
      <Field label="Time" as="select" value={slot.hour} onChange={(e) => onChange({ hour: Number(e.target.value) })}>
        {hours.map((h) => <option key={h} value={h}>{hourLabel(h)}</option>)}
      </Field>
      <Field label="Guests" type="number" min={1} max={20} value={slot.party} onChange={(e) => onChange({ party: Number(e.target.value) })} />
    </div>
  );
}
