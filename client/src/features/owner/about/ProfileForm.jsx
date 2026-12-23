import { ownerApi } from '../../../api/owner.api.js';
import Field from '../../../components/ui/Field.jsx';
import { useToast } from '../../../context/ToastContext.jsx';
import { hourLabel } from '../../../utils/format.js';
import { useSubmit as useForm } from '../../auth/hooks/useSubmit.js';

const HOURS = Array.from({ length: 25 }, (_, h) => h);

export default function ProfileForm({ restaurant, onSaved }) {
  const toast = useToast();
  const { takeaway } = restaurant;
  const form = useForm({
    name: restaurant.name, phone: restaurant.phone, bio: restaurant.bio, story: restaurant.story,
    address: restaurant.address, cuisines: restaurant.cuisines.join(', '),
    openHour: restaurant.openHour, closeHour: restaurant.closeHour,
    takeawayEnabled: takeaway.enabled, takeawayNote: takeaway.note, prepMinutes: takeaway.prepMinutes,
  }, async ({ cuisines, takeawayEnabled, takeawayNote, prepMinutes, openHour, closeHour, ...rest }) => {
    await ownerApi.saveProfile({
      ...rest,
      openHour: Number(openHour),
      closeHour: Number(closeHour),
      cuisines: cuisines.split(',').map((c) => c.trim()).filter(Boolean),
      takeaway: { enabled: takeawayEnabled, note: takeawayNote, prepMinutes: Number(prepMinutes) },
    });
    toast.success('Saved. Customers see this now.');
    onSaved();
  });

  const hourSelect = (name, label) => (
    <Field label={label} as="select" {...form.bind(name)}>
      {HOURS.map((h) => <option key={h} value={h}>{h === 24 ? 'Midnight' : hourLabel(h)}</option>)}
    </Field>
  );

  return (
    <form onSubmit={form.submit} className="card grid gap-4 p-5 md:grid-cols-2">
      <Field label="Restaurant name" required {...form.bind('name')} />
      <Field label="Phone" type="tel" required {...form.bind('phone')} />
      <Field label="Short bio" maxLength={200} {...form.bind('bio')} />
      <Field label="Cuisines" hint="Separate with commas" {...form.bind('cuisines')} />
      <div className="md:col-span-2"><Field label="Our story" as="textarea" rows={4} maxLength={2000} {...form.bind('story')} /></div>
      <div className="md:col-span-2"><Field label="Address" maxLength={160} {...form.bind('address')} /></div>
      {hourSelect('openHour', 'Opens')}
      {hourSelect('closeHour', 'Closes')}
      <label className="flex items-center gap-2 text-sm md:col-span-2">
        <input type="checkbox" className="accent-[#c9a44c]" checked={form.values.takeawayEnabled}
          onChange={(e) => form.setValues((v) => ({ ...v, takeawayEnabled: e.target.checked }))} />
        We offer takeaway
      </label>
      <Field label="Takeaway note" maxLength={300} {...form.bind('takeawayNote')} />
      <Field label="Preparation minutes" type="number" min={5} max={180} {...form.bind('prepMinutes')} />
      <button className="btn-gold md:col-span-2" disabled={form.busy}>Save details</button>
    </form>
  );
}
