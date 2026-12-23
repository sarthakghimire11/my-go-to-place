import { useState } from 'react';
import { errorMessage } from '../../../api/client.js';
import { useToast } from '../../../context/ToastContext.jsx';

/** Small forms: controlled values, busy flag and error messages. */
export function useSubmit(initial, onSubmit) {
  const [values, setValues] = useState(initial);
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  async function submit(event) {
    event.preventDefault();
    if (busy) return; // no double submits
    setBusy(true);
    try {
      await onSubmit(values);
    } catch (error) {
      toast.error(error.response ? errorMessage(error) : error.message);
    } finally {
      setBusy(false);
    }
  }

  return { values, setValues, bind, submit, busy };
}
