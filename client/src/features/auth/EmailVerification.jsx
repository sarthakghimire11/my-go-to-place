import { useEffect, useState } from 'react';
import { authApi } from '../../api/auth.api.js';
import { errorMessage } from '../../api/client.js';
import Field from '../../components/ui/Field.jsx';
import { useToast } from '../../context/ToastContext.jsx';

/** Email → code → verification token. Editing the email starts again. */
export default function EmailVerification({ purpose, token, onVerified, label = 'Gmail address' }) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);
  const [wait, setWait] = useState(0);
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (!wait) return undefined;
    const timer = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  async function run(action) {
    setBusy(true);
    try {
      await action();
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  const send = () => run(async () => {
    const { message } = await authApi.requestOtp(email, purpose);
    setSent(true);
    setWait(60);
    toast.success(message);
  });

  const verify = () => run(async () => {
    const { verificationToken } = await authApi.verifyOtp(email, purpose, code);
    onVerified(verificationToken);
  });

  function changeEmail(event) {
    setEmail(event.target.value);
    setSent(false);
    setCode('');
    onVerified(null);
  }

  // Enter must verify, not submit the surrounding form.
  const onEnter = (action) => (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <Field label={label} type="email" value={email} onChange={changeEmail} onKeyDown={onEnter(send)} autoComplete="email" placeholder="you@gmail.com" required />
        </div>
        {!token && (
          <button type="button" className="btn-ghost" onClick={send} disabled={busy || wait > 0 || !email}>
            {wait ? `${wait}s` : sent ? 'Resend' : 'Send OTP'}
          </button>
        )}
      </div>
      {sent && !token && (
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Field label="6 digit code" inputMode="numeric" autoComplete="one-time-code" maxLength={6}
              value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} onKeyDown={onEnter(verify)} />
          </div>
          <button type="button" className="btn-maroon" onClick={verify} disabled={busy || code.length !== 6}>Verify</button>
        </div>
      )}
      {token && <p className="text-sm text-gold">✓ Email verified</p>}
    </div>
  );
}
