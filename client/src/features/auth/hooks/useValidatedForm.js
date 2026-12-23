import { useState } from 'react';
import { errorMessage } from '../../../api/client.js';
import { useToast } from '../../../context/ToastContext.jsx';
import { useDraft } from './useDraft.js';

const SECRET = ['password', 'confirmPassword'];

/**
 * Sign-up forms: live validation per field, server errors shown on the matching
 * field, focus moved to the first problem, and a draft kept for recovery.
 */
export function useValidatedForm({ draftKey, initial, rules, formats = {}, onSubmit }) {
  const [values, setValues, clearDraft] = useDraft(draftKey, initial, SECRET);
  const [touched, setTouched] = useState({});
  const [serverErrors, setServerErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  const check = (name) => rules[name]?.(values[name] ?? '', values) ?? '';
  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setServerErrors((e) => ({ ...e, [name]: undefined }));
  };

  const bind = (name) => ({
    name,
    value: values[name] ?? '',
    error: serverErrors[name] || (touched[name] ? check(name) : ''),
    onChange: (e) => set(name, formats[name]?.change?.(e.target.value) ?? e.target.value),
    onBlur: () => {
      if (formats[name]?.blur) set(name, formats[name].blur(values[name] ?? ''));
      setTouched((t) => ({ ...t, [name]: true }));
    },
  });

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const invalid = Object.keys(rules).filter(check);
    setTouched(Object.fromEntries(Object.keys(rules).map((n) => [n, true])));
    if (invalid.length) return form.elements[invalid[0]]?.focus();

    setBusy(true);
    try {
      await onSubmit(values);
      clearDraft();
    } catch (error) {
      const details = error.response?.data?.details ?? [];
      setServerErrors(Object.fromEntries(details.map((d) => [d.field, d.message])));
      if (details.some((d) => d.field === 'verificationToken')) set('verificationToken', '');
      toast.error(error.response || error.request ? errorMessage(error) : error.message);
    } finally {
      setBusy(false);
    }
    return undefined;
  }

  return { values, set, bind, submit, busy };
}
