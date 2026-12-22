import mongoose from 'mongoose';
import { imageSchema } from './imageSchema.js';

const postSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    image: { type: imageSchema, required: true },
    caption: { type: String, default: '' },
  },
  { timestamps: true },
);
postSchema.index({ restaurant: 1, createdAt: -1 });

export const Post = mongoose.model('Post', postSchema);
