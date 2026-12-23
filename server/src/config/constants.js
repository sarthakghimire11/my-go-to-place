export const ROLES = Object.freeze({ CUSTOMER: 'customer', RESTAURANT: 'restaurant' });
export const OTP_PURPOSES = Object.freeze({ REGISTER: 'register', RESET: 'reset' });
export const MENU_CATEGORIES = ['Starters', 'Mains', 'Momo & Snacks', 'Desserts', 'Drinks'];
export const TABLE_AREAS = ['Dining Room', 'Terrace', 'VIP Room', 'Patio'];
export const TABLE_SHAPES = ['round', 'square', 'long'];
export const RESERVATION_STATUS = ['booked', 'seated', 'completed', 'cancelled'];

export const LIMITS = Object.freeze({
  bcryptRounds: 12,
  accessTokenTtl: '15m',
  refreshTokenDays: 7,
  refreshReuseGraceMs: 10_000,
  otpTtlMinutes: 10,
  otpResendSeconds: 60,
  otpMaxAttempts: 5,
  loginMaxAttempts: 5,
  loginLockMinutes: 15,
  uploadBytes: 5 * 1024 * 1024,
  bookingWindowDays: 30,
  occupancyMaxHours: 4, // a forgotten "occupied" table frees itself
  emailAttempts: 3,
});
