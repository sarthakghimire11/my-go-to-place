import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../../api/auth.api.js';
import Field from '../../../components/ui/Field.jsx';
import ImagePicker from '../../../components/ui/ImagePicker.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { useToast } from '../../../context/ToastContext.jsx';
import AuthLayout from '../components/AuthLayout.jsx';
import EmailVerification from '../components/EmailVerification.jsx';
import PasswordFields from '../components/PasswordFields.jsx';
import { useValidatedForm } from '../hooks/useValidatedForm.js';
import { phoneInput, tidyName } from '../validation/formatters.js';
import { confirms, personName, phone, restaurantName, strongPassword } from '../validation/rules.js';

const INITIAL = {
  restaurantName: '', managerFirstName: '', managerLastName: '', email: '', verificationToken: '',
  phone: '', password: '', confirmPassword: '',
};
const RULES = {
  restaurantName, managerFirstName: personName('Manager first name'), managerLastName: personName('Manager last name'),
  phone, password: strongPassword, confirmPassword: confirms,
};
const FORMATS = { managerFirstName: { blur: tidyName }, managerLastName: { blur: tidyName }, phone: { change: phoneInput } };

export default function RegisterRestaurantPage() {
  const [logo, setLogo] = useState(null);
  const { signIn } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const form = useValidatedForm({
    draftKey: 'mgtp:signup:restaurant',
    initial: INITIAL,
    rules: RULES,
    formats: FORMATS,
    onSubmit: async ({ confirmPassword, ...values }) => {
      signIn(await authApi.registerRestaurant(values, logo));
      navigate('/', { replace: true });
    },
  });
  const { verificationToken: token, email } = form.values;

  function submit(event) {
    if (logo) return form.submit(event);
    event.preventDefault();
    return toast.error('Please add a restaurant profile picture');
  }

  return (
    <AuthLayout title="List your restaurant" subtitle="Your posts appear in every food lover's feed. Your progress is kept if the page reloads.">
      <form onSubmit={submit} noValidate className="space-y-4">
        <Field label="Restaurant name" maxLength={80} {...form.bind('restaurantName')} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Manager first name" maxLength={50} {...form.bind('managerFirstName')} />
          <Field label="Manager last name" maxLength={50} {...form.bind('managerLastName')} />
        </div>
        <EmailVerification purpose="register" email={email} token={token}
          onEmail={(v) => form.set('email', v)} onVerified={(v) => form.set('verificationToken', v)} />
        <Field label="Phone number" type="tel" {...form.bind('phone')} />
        <ImagePicker label="Restaurant profile picture" file={logo} onChange={setLogo} />
        <PasswordFields form={form} />
        <button className="btn-gold w-full" disabled={!token || form.busy}>
          {form.busy ? 'Creating…' : token ? 'Create restaurant account' : 'Verify your email to continue'}
        </button>
      </form>
      <p className="mt-5 text-sm text-cream/60">Already registered? <Link to="/login" className="text-gold">Log in</Link></p>
    </AuthLayout>
  );
}
