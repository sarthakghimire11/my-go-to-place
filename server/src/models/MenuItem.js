import mongoose from 'mongoose';
import { MENU_CATEGORIES } from '../config/constants.js';
import { imageSchema } from './imageSchema.js';

const menuItemSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: MENU_CATEGORIES, required: true },
    isSignature: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
    image: imageSchema,
  },
  { timestamps: true },
);
menuItemSchema.index({ restaurant: 1, category: 1 });
menuItemSchema.index({ isSignature: 1, createdAt: -1 });

export const MenuItem = mongoose.model('MenuItem', menuItemSchema);
