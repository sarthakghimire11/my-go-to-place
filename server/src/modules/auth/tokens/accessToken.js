import jwt from 'jsonwebtoken';
import { LIMITS } from '../../../config/constants.js';
import { env } from '../../../config/env.js';

export const signAccessToken = (user) =>
  jwt.sign({ role: user.role }, env.jwtAccessSecret, {
    algorithm: 'HS256',
    subject: String(user._id),
    expiresIn: LIMITS.accessTokenTtl,
  });
