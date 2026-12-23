import { useState } from 'react';
import { errorMessage } from '../../../api/client.js';
import { useToast } from '../../../context/ToastContext.jsx';

/** Runs a write request with a busy flag and success/error messages. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  async function run(action, successMessage) {
    setBusy(true);
    try {
      await action();
      if (successMessage) toast.success(successMessage);
      return true;
    } catch (error) {
      toast.error(errorMessage(error));
      return false;
    } finally {
      setBusy(false);
    }
  }

  return { run, busy };
}
