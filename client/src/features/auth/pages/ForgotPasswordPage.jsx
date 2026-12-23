import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../../api/auth.api.js';
import { useToast } from '../../../context/ToastContext.jsx';
import AuthLayout from '../components/AuthLayout.jsx';
import EmailVerification from '../components/EmailVerification.jsx';
import PasswordFields from '../components/PasswordFields.jsx';
import { useValidatedForm } from '../hooks/useValidatedForm.js';
import { confirms, strongPassword } from '../validation/rules.js';

const INITIAL = { email: '', verificationToken: '', password: '', confirmPassword: '' };
const RULES = { password: strongPassword, confirmPassword: confirms };

export default function ForgotPasswordPage() {
  const toast = useToast();
  const navigate = useNavigate();
  const form = useValidatedForm({
    draftKey: 'mgtp:reset',
    initial: INITIAL,
    rules: RULES,
    onSubmit: async ({ confirmPassword, ...values }) => {
      const { message } = await authApi.resetPassword(values);
      toast.success(message);
      navigate('/login');
    },
  });
  const { verificationToken: token, email } = form.values;

  return (
    <AuthLayout title="Reset password" subtitle="We will email you a code.">
      <form onSubmit={form.submit} noValidate className="space-y-4">
        <EmailVerification purpose="reset" label="Account email" email={email} token={token}
          onEmail={(v) => form.set('email', v)} onVerified={(v) => form.set('verificationToken', v)} />
        {token && <PasswordFields form={form} />}
        {token && <button className="btn-gold w-full" disabled={form.busy}>Save new password</button>}
      </form>
      <Link to="/login" className="mt-5 inline-block text-sm text-gold">Back to log in</Link>
    </AuthLayout>
  );
}
