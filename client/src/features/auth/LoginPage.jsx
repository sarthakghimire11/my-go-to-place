import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth.api.js';
import Field from '../../components/ui/Field.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import AuthLayout from './AuthLayout.jsx';
import { useForm } from './useForm.js';

const ROLES = [['customer', 'Food lover'], ['restaurant', 'Restaurant']];

export default function LoginPage() {
  const [role, setRole] = useState('customer');
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from;

  const form = useForm({ email: '', password: '' }, async (values) => {
    const session = await authApi.login({ ...values, role });
    signIn(session);
    navigate(role === 'restaurant' ? '/dashboard' : from || '/', { replace: true });
  });

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to see menus, tables and more.">
      <div className="mb-5 grid grid-cols-2 gap-2" role="group" aria-label="Account type">
        {ROLES.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={role === value} onClick={() => setRole(value)}
            className={role === value ? 'chip-active' : 'chip'}>{label}</button>
        ))}
      </div>
      <form onSubmit={form.submit} className="space-y-4">
        <Field label="Email" type="email" autoComplete="email" required {...form.bind('email')} />
        <Field label="Password" type="password" autoComplete="current-password" required {...form.bind('password')} />
        <button className="btn-gold w-full" disabled={form.busy}>{form.busy ? 'Logging in…' : 'Log in'}</button>
      </form>
      <div className="mt-5 flex flex-wrap justify-between gap-2 text-sm">
        <Link to="/forgot-password" className="text-cream/60 hover:text-gold">Forgot password?</Link>
        <Link to={`/register/${role}`} className="text-gold">Create a {role === 'restaurant' ? 'restaurant' : 'free'} account</Link>
      </div>
    </AuthLayout>
  );
}
