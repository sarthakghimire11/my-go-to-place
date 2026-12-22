import mongoose from 'mongoose';

export const imageSchema = new mongoose.Schema(
  { url: String, publicId: String, width: Number, height: Number },
  { _id: false },
);
