import { useEffect, useState } from 'react';
import { authApi } from '../../../api/auth.api.js';
import { errorMessage } from '../../../api/client.js';
import { useToast } from '../../../context/ToastContext.jsx';

/** Send, resend cooldown and verify. Verification runs by itself on the 6th digit. */
export function useOtp({ email, purpose, onVerified }) {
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
    setCode('');
    toast.success(message);
  });

  const verify = (value) => run(async () => {
    const { verificationToken } = await authApi.verifyOtp(email, purpose, value);
    onVerified(verificationToken);
  });

  function type(raw) {
    const next = raw.replace(/\D/g, '').slice(0, 6);
    setCode(next);
    if (next.length === 6 && next !== code) verify(next);
  }

  const reset = () => { setSent(false); setCode(''); };

  return { code, sent, wait, busy, send, type, reset };
}
