import mongoose from 'mongoose';
import { TABLE_AREAS, TABLE_SHAPES } from '../config/constants.js';

const diningTableSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    label: { type: String, required: true, trim: true },
    seats: { type: Number, required: true, min: 1, max: 20 },
    area: { type: String, enum: TABLE_AREAS, required: true },
    occupiedSince: { type: Date, default: null }, // walk-ins marked by staff
    shape: { type: String, enum: TABLE_SHAPES, default: 'square' },
  },
  { timestamps: true },
);
diningTableSchema.index({ restaurant: 1, label: 1 }, { unique: true });

export const DiningTable = mongoose.model('DiningTable', diningTableSchema);
