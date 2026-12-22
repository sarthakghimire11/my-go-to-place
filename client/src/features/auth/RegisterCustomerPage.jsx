import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth.api.js';
import Field from '../../components/ui/Field.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import AuthLayout from './AuthLayout.jsx';
import EmailVerification from './EmailVerification.jsx';
import PasswordFields from './PasswordFields.jsx';
import { useForm } from './useForm.js';

export default function RegisterCustomerPage() {
  const [token, setToken] = useState(null);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const form = useForm({ firstName: '', lastName: '', phone: '', password: '', confirmPassword: '' }, async (values) => {
    signIn(await authApi.registerCustomer({ ...values, verificationToken: token }));
    navigate('/', { replace: true });
  });

  return (
    <AuthLayout title="Join the table" subtitle="Create your account to explore restaurants.">
      <form onSubmit={form.submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" autoComplete="given-name" maxLength={50} required {...form.bind('firstName')} />
          <Field label="Last name" autoComplete="family-name" maxLength={50} required {...form.bind('lastName')} />
        </div>
        <EmailVerification purpose="register" token={token} onVerified={setToken} />
        <Field label="Phone (optional)" type="tel" autoComplete="tel" {...form.bind('phone')} />
        <PasswordFields form={form} />
        <button className="btn-gold w-full" disabled={!token || form.busy}>{token ? 'Create account' : 'Verify your email to continue'}</button>
      </form>
      <p className="mt-5 text-sm text-cream/60">
        Own a restaurant? <Link to="/register/restaurant" className="text-gold">Register it here</Link> · <Link to="/login" className="text-gold">Log in</Link>
      </p>
    </AuthLayout>
  );
}
