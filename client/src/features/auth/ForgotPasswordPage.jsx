import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth.api.js';
import { useToast } from '../../context/ToastContext.jsx';
import AuthLayout from './AuthLayout.jsx';
import EmailVerification from './EmailVerification.jsx';
import PasswordFields from './PasswordFields.jsx';
import { useForm } from './useForm.js';

export default function ForgotPasswordPage() {
  const [token, setToken] = useState(null);
  const toast = useToast();
  const navigate = useNavigate();

  const form = useForm({ password: '', confirmPassword: '' }, async (values) => {
    const { message } = await authApi.resetPassword({ ...values, verificationToken: token });
    toast.success(message);
    navigate('/login');
  });

  return (
    <AuthLayout title="Reset password" subtitle="We will email you a code.">
      <form onSubmit={form.submit} className="space-y-4">
        <EmailVerification purpose="reset" token={token} onVerified={setToken} label="Account email" />
        {token && <PasswordFields form={form} />}
        {token && <button className="btn-gold w-full" disabled={form.busy}>Save new password</button>}
      </form>
      <Link to="/login" className="mt-5 inline-block text-sm text-gold">Back to log in</Link>
    </AuthLayout>
  );
}
