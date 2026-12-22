import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { LIMITS, ROLES } from '../config/constants.js';

const userSchema = new mongoose.Schema(
  {
    role: { type: String, enum: Object.values(ROLES), required: true, immutable: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    failedLogins: { type: Number, default: 0, select: false },
    lockUntil: { type: Date, select: false },
  },
  { timestamps: true },
);

// bcrypt generates a unique salt per password and stores it inside the hash.
userSchema.pre('save', async function hashPassword() {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, LIMITS.bcryptRounds);
});

userSchema.methods.toPublic = function toPublic() {
  const { _id, role, email, firstName, lastName, phone } = this;
  return { id: _id, role, email, firstName, lastName, phone };
};

export const User = mongoose.model('User', userSchema);
