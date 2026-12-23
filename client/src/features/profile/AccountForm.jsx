import { restaurantsApi } from '../../api/restaurants.api.js';
import Field from '../../components/ui/Field.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { useSubmit as useForm } from '../auth/hooks/useSubmit.js';

export default function AccountForm() {
  const { user, setUser } = useAuth();
  const toast = useToast();
  const form = useForm({ firstName: user.firstName, lastName: user.lastName, phone: user.phone ?? '' }, async (values) => {
    const { user: next } = await restaurantsApi.updateMe(values);
    setUser(next);
    toast.success('Profile saved');
  });

  return (
    <form onSubmit={form.submit} className="card space-y-4 p-5">
      <h2 className="text-2xl text-gold">Details</h2>
      <p className="text-sm text-cream/55">{user.email}</p>
      <Field label="First name" required {...form.bind('firstName')} />
      <Field label="Last name" required {...form.bind('lastName')} />
      <Field label="Phone (optional)" type="tel" {...form.bind('phone')} />
      <button className="btn-gold" disabled={form.busy}>Save</button>
    </form>
  );
}
