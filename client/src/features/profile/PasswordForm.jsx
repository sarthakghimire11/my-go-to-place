import { restaurantsApi } from '../../api/restaurants.api.js';
import { setAccessToken } from '../../api/client.js';
import Field from '../../components/ui/Field.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { useForm } from '../auth/useForm.js';

const EMPTY = { currentPassword: '', newPassword: '' };

export default function PasswordForm() {
  const toast = useToast();
  const form = useForm(EMPTY, async (values) => {
    const { accessToken } = await restaurantsApi.changePassword(values);
    setAccessToken(accessToken);
    form.setValues(EMPTY);
    toast.success('Password changed. Other devices were signed out.');
  });

  return (
    <form onSubmit={form.submit} className="card space-y-4 p-5">
      <h2 className="text-2xl text-gold">Password</h2>
      <Field label="Current password" type="password" autoComplete="current-password" required {...form.bind('currentPassword')} />
      <Field label="New password" type="password" autoComplete="new-password" minLength={8} required {...form.bind('newPassword')} />
      <button className="btn-maroon" disabled={form.busy}>Change password</button>
    </form>
  );
}
