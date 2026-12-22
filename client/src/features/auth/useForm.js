import { useState } from 'react';
import { errorMessage } from '../../api/client.js';
import { useToast } from '../../context/ToastContext.jsx';

export function useForm(initial, onSubmit) {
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
    setBusy(true);
    try {
      await onSubmit(values);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return { values, setValues, bind, submit, busy };
}
