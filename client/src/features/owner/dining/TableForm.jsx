import { ownerApi } from '../../../api/owner.api.js';
import Field from '../../../components/ui/Field.jsx';
import { TABLE_AREAS, TABLE_SHAPES } from '../../../utils/constants.js';
import { useSubmit as useForm } from '../../auth/hooks/useSubmit.js';

export default function TableForm({ onSaved }) {
  const form = useForm({ label: '', seats: 4, area: TABLE_AREAS[0], shape: 'square' }, async (values) => {
    await ownerApi.addTable({ ...values, seats: Number(values.seats) });
    form.setValues((v) => ({ ...v, label: '' }));
    onSaved();
  });

  return (
    <form onSubmit={form.submit} className="card grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
      <Field label="Label" placeholder="T-1" required maxLength={10} {...form.bind('label')} />
      <Field label="Seats" type="number" min={1} max={20} required {...form.bind('seats')} />
      <Field label="Area" as="select" {...form.bind('area')}>{TABLE_AREAS.map((a) => <option key={a}>{a}</option>)}</Field>
      <Field label="Shape" as="select" {...form.bind('shape')}>{TABLE_SHAPES.map((s) => <option key={s}>{s}</option>)}</Field>
      <button className="btn-gold" disabled={form.busy}>Add table</button>
    </form>
  );
}
