import { book as createBooking } from './services/booking.service.js';
import { listForCustomer } from './services/query.service.js';
import { cancel as cancelBooking } from './services/status.service.js';

export const book = async (req, res) => res.status(201).json(await createBooking(req.user.id, req.body));
export const mine = async (req, res) => res.json({ items: await listForCustomer(req.user.id) });
export const cancel = async (req, res) => res.json(await cancelBooking(req.user.id, req.params.id));
