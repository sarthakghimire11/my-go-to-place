import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../../api/auth.api.js';
import Field from '../../../components/ui/Field.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import AuthLayout from '../components/AuthLayout.jsx';
import EmailVerification from '../components/EmailVerification.jsx';
import PasswordFields from '../components/PasswordFields.jsx';
import { useValidatedForm } from '../hooks/useValidatedForm.js';
import { phoneInput, tidyName } from '../validation/formatters.js';
import { confirms, optionalPhone, personName, strongPassword } from '../validation/rules.js';

const INITIAL = { firstName: '', lastName: '', email: '', verificationToken: '', phone: '', password: '', confirmPassword: '' };
const RULES = {
  firstName: personName('First name'), lastName: personName('Last name'), phone: optionalPhone,
  password: strongPassword, confirmPassword: confirms,
};
const FORMATS = { firstName: { blur: tidyName }, lastName: { blur: tidyName }, phone: { change: phoneInput } };

export default function RegisterCustomerPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const form = useValidatedForm({
    draftKey: 'mgtp:signup:customer',
    initial: INITIAL,
    rules: RULES,
    formats: FORMATS,
    onSubmit: async ({ confirmPassword, ...values }) => {
      signIn(await authApi.registerCustomer(values));
      navigate('/', { replace: true });
    },
  });
  const { verificationToken: token, email } = form.values;

  return (
    <AuthLayout title="Join the table" subtitle="Create your account to explore restaurants.">
      <form onSubmit={form.submit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" autoComplete="given-name" maxLength={50} {...form.bind('firstName')} />
          <Field label="Last name" autoComplete="family-name" maxLength={50} {...form.bind('lastName')} />
        </div>
        <EmailVerification purpose="register" email={email} token={token}
          onEmail={(v) => form.set('email', v)} onVerified={(v) => form.set('verificationToken', v)} />
        <Field label="Phone (optional)" type="tel" autoComplete="tel" {...form.bind('phone')} />
        <PasswordFields form={form} />
        <button className="btn-gold w-full" disabled={!token || form.busy}>
          {form.busy ? 'Creating…' : token ? 'Create account' : 'Verify your email to continue'}
        </button>
      </form>
      <p className="mt-5 text-sm text-cream/60">
        Own a restaurant? <Link to="/register/restaurant" className="text-gold">Register it here</Link> · <Link to="/login" className="text-gold">Log in</Link>
      </p>
    </AuthLayout>
  );
}
