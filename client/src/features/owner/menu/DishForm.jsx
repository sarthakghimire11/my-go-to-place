import { useState } from 'react';
import { ownerApi } from '../../../api/owner.api.js';
import Field from '../../../components/ui/Field.jsx';
import ImagePicker from '../../../components/ui/ImagePicker.jsx';
import { MENU_CATEGORIES } from '../../../utils/constants.js';
import { useSubmit as useForm } from '../../auth/hooks/useSubmit.js';

export default function DishForm({ dish, onSaved }) {
  const [file, setFile] = useState(null);
  const form = useForm({
    name: dish?.name ?? '',
    description: dish?.description ?? '',
    price: dish?.price ?? '',
    category: dish?.category ?? MENU_CATEGORIES[1],
    isSignature: dish?.isSignature ?? false,
    isAvailable: dish?.isAvailable ?? true,
  }, async (values) => {
    const body = new FormData();
    Object.entries(values).forEach(([key, value]) => body.append(key, value));
    if (file) body.append('image', file);
    await ownerApi.saveDish(dish?._id, body);
    onSaved();
  });

  const toggle = (name, label) => (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" className="accent-[#c9a44c]" checked={form.values[name]}
        onChange={(e) => form.setValues((v) => ({ ...v, [name]: e.target.checked }))} />
      {label}
    </label>
  );

  return (
    <form onSubmit={form.submit} className="space-y-3">
      <Field label="Dish name" required maxLength={60} {...form.bind('name')} />
      <Field label="Description" maxLength={200} {...form.bind('description')} />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Price (Rs)" type="number" min={0} required {...form.bind('price')} />
        <Field label="Category" as="select" {...form.bind('category')}>
          {MENU_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </Field>
      </div>
      <ImagePicker label={dish?.image ? 'Replace photo' : 'Add photo'} file={file} onChange={setFile} />
      <div className="flex gap-5">{toggle('isSignature', 'Signature dish')}{toggle('isAvailable', 'Available')}</div>
      <button className="btn-gold w-full" disabled={form.busy}>Save dish</button>
    </form>
  );
}
