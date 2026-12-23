import { useState } from 'react';
import { errorMessage } from '../../api/client.js';
import { restaurantsApi } from '../../api/restaurants.api.js';
import { useToast } from '../../context/ToastContext.jsx';
import { hourLabel } from '../../utils/format.js';

export function useReservation(onDone) {
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  async function reserve(table, { date, hour, party }) {
    setBusy(true);
    try {
      await restaurantsApi.book({ tableId: table._id, date, hour, partySize: party });
      toast.success(`Table ${table.label} is yours at ${hourLabel(hour)}`);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
      onDone();
    }
  }

  return { reserve, busy };
}
