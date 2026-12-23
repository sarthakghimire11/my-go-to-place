import { restaurantsApi } from '../../api/restaurants.api.js';
import { setAccessToken } from '../../api/client.js';
import Field from '../../components/ui/Field.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { strongPassword } from '../auth/validation/rules.js';
import { useLogout } from '../../components/layout/useLogout.js';
import { useToast } from '../../context/ToastContext.jsx';
import { useSubmit as useForm } from '../auth/hooks/useSubmit.js';

const EMPTY = { currentPassword: '', newPassword: '' };

export default function PasswordForm() {
  const toast = useToast();
  const { user } = useAuth();
  const logout = useLogout();
  const form = useForm(EMPTY, async (values) => {
    const weak = strongPassword(values.newPassword);
    if (weak) throw new Error(weak);
    const { accessToken } = await restaurantsApi.changePassword(user.email, values);
    setAccessToken(accessToken);
    form.setValues(EMPTY);
    toast.success('Password changed. Other devices were signed out.');
  });

  return (
    <form onSubmit={form.submit} className="card space-y-4 p-5">
      <h2 className="text-2xl text-gold">Password</h2>
      <Field label="Current password" type="password" autoComplete="current-password" required {...form.bind('currentPassword')} />
      <Field label="New password" type="password" autoComplete="new-password" minLength={8} required {...form.bind('newPassword')} />
      <p className="text-xs text-cream/45">8+ characters with upper, lower case and a number.</p>
      <div className="flex flex-wrap gap-3">
        <button className="btn-maroon" disabled={form.busy}>Change password</button>
        <button type="button" className="btn-ghost" onClick={() => logout({ everywhere: true })}>Log out of all devices</button>
      </div>
    </form>
  );
}
