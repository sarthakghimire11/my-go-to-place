import mongoose from 'mongoose';
import { imageSchema } from './imageSchema.js';

const restaurantSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    name: { type: String, required: true, trim: true },
    managerFirstName: String,
    managerLastName: String,
    phone: String,
    logo: imageSchema,
    coverImage: imageSchema, // copy of the newest post, so the feed needs one query
    bio: { type: String, default: '' },
    story: { type: String, default: '' },
    address: { type: String, default: '' },
    cuisines: { type: [String], default: [] },
    openHour: { type: Number, default: 10 },
    closeHour: { type: Number, default: 22 },
    takeaway: {
      enabled: { type: Boolean, default: false },
      note: { type: String, default: '' },
      prepMinutes: { type: Number, default: 30 },
    },
  },
  { timestamps: true },
);
restaurantSchema.index({ createdAt: -1 });
restaurantSchema.index({ name: 1 });

export const Restaurant = mongoose.model('Restaurant', restaurantSchema);
