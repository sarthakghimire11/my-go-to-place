import { z } from 'zod';
import { RESERVATION_STATUS } from '../../config/constants.js';
import { objectId } from '../../utils/validation.js';

export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use the format YYYY-MM-DD')
  .refine((v) => !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v), 'That date does not exist');

export const createReservation = z.object({
  tableId: objectId,
  date: isoDate,
  hour: z.number().int().min(0).max(23),
  partySize: z.number().int().min(1).max(20),
});

export const updateStatus = z.object({ status: z.enum(RESERVATION_STATUS) });
