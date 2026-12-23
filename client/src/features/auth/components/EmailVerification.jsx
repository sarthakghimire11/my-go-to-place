import Field from '../../../components/ui/Field.jsx';
import { useOtp } from '../hooks/useOtp.js';

/** Email → code → verification token. Editing the email starts again. */
export default function EmailVerification({ purpose, email, token, onEmail, onVerified, label = 'Gmail address' }) {
  const otp = useOtp({ email, purpose, onVerified });

  function changeEmail(event) {
    onEmail(event.target.value);
    onVerified('');
    otp.reset();
  }

  function sendOnEnter(event) {
    if (event.key !== 'Enter') return;
    event.preventDefault(); // do not submit the surrounding form
    otp.send();
  }

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <Field label={label} name="email" type="email" autoComplete="email" placeholder="you@gmail.com" value={email} onChange={changeEmail} onKeyDown={sendOnEnter} />
        </div>
        {!token && (
          <button type="button" className="btn-ghost" onClick={otp.send} disabled={otp.busy || otp.wait > 0 || !email.includes('@')}>
            {otp.wait ? `${otp.wait}s` : otp.sent ? 'Resend' : 'Send OTP'}
          </button>
        )}
      </div>
      {otp.sent && !token && (
        <Field label="6 digit code" inputMode="numeric" autoComplete="one-time-code" value={otp.code}
          hint={otp.busy ? 'Checking…' : 'Verifies automatically. Check spam if it has not arrived.'}
          onChange={(e) => otp.type(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()} />
      )}
      {token && <p className="text-sm text-gold">✓ Email verified</p>}
    </div>
  );
}
