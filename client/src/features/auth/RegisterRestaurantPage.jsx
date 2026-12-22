import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth.api.js';
import Field from '../../components/ui/Field.jsx';
import ImagePicker from '../../components/ui/ImagePicker.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import AuthLayout from './AuthLayout.jsx';
import EmailVerification from './EmailVerification.jsx';
import PasswordFields from './PasswordFields.jsx';
import { useForm } from './useForm.js';

const EMPTY = { restaurantName: '', managerFirstName: '', managerLastName: '', phone: '', password: '', confirmPassword: '' };

export default function RegisterRestaurantPage() {
  const [token, setToken] = useState(null);
  const [logo, setLogo] = useState(null);
  const { signIn } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const form = useForm(EMPTY, async (values) => {
    if (!logo) return toast.error('Please add a restaurant profile picture');
    const body = new FormData();
    Object.entries({ ...values, verificationToken: token }).forEach(([key, value]) => body.append(key, value));
    body.append('logo', logo);
    signIn(await authApi.registerRestaurant(body));
    navigate('/dashboard', { replace: true });
  });

  return (
    <AuthLayout title="List your restaurant" subtitle="Your posts appear in every food lover's feed.">
      <form onSubmit={form.submit} className="space-y-4">
        <Field label="Restaurant name" maxLength={80} required {...form.bind('restaurantName')} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Manager first name" maxLength={50} required {...form.bind('managerFirstName')} />
          <Field label="Manager last name" maxLength={50} required {...form.bind('managerLastName')} />
        </div>
        <EmailVerification purpose="register" token={token} onVerified={setToken} />
        <Field label="Phone number" type="tel" required {...form.bind('phone')} />
        <ImagePicker label="Restaurant profile picture" file={logo} onChange={setLogo} />
        <PasswordFields form={form} />
        <button className="btn-gold w-full" disabled={!token || form.busy}>{token ? 'Create restaurant account' : 'Verify your email to continue'}</button>
      </form>
      <p className="mt-5 text-sm text-cream/60">Already registered? <Link to="/login" className="text-gold">Log in</Link></p>
    </AuthLayout>
  );
}
