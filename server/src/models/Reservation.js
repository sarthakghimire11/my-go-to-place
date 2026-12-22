import mongoose from 'mongoose';
import { RESERVATION_STATUS } from '../config/constants.js';

const ref = (model) => ({ type: mongoose.Schema.Types.ObjectId, ref: model, required: true });

const reservationSchema = new mongoose.Schema(
  {
    restaurant: ref('Restaurant'),
    table: ref('DiningTable'),
    customer: ref('User'),
    tableLabel: String,
    date: { type: String, required: true }, // YYYY-MM-DD, restaurant local time
    hour: { type: Number, required: true },
    partySize: { type: Number, required: true },
    status: { type: String, enum: RESERVATION_STATUS, default: 'booked' },
    active: { type: Boolean, default: true }, // true while the table is held
  },
  { timestamps: true },
);

// The database itself refuses double bookings, even for simultaneous requests.
const whileActive = { unique: true, partialFilterExpression: { active: true } };
reservationSchema.index({ table: 1, date: 1, hour: 1 }, whileActive);
reservationSchema.index({ customer: 1, date: 1, hour: 1 }, whileActive);
reservationSchema.index({ restaurant: 1, date: 1 });

export const Reservation = mongoose.model('Reservation', reservationSchema);
