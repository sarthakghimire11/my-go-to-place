const NAME = /^[\p{L}\p{M}' .-]+$/u;

export const required = (label) => (v) => (v.trim() ? '' : `${label} is required`);

export const personName = (label) => (v) =>
  required(label)(v) || (NAME.test(v.trim()) ? '' : `${label} may only contain letters`);

export const restaurantName = (v) => (v.trim().length >= 2 ? '' : 'Restaurant name needs at least 2 characters');

export const phone = (v) => (/^\+?\d{7,15}$/.test(v) ? '' : 'Enter 7 to 15 digits');
export const optionalPhone = (v) => (v ? phone(v) : '');

export const passwordChecks = [
  ['8 or more characters', (v) => v.length >= 8 && v.length <= 72],
  ['A lowercase letter', (v) => /[a-z]/.test(v)],
  ['An uppercase letter', (v) => /[A-Z]/.test(v)],
  ['A number', (v) => /\d/.test(v)],
];

export const strongPassword = (v) => (passwordChecks.every(([, ok]) => ok(v)) ? '' : 'Password does not meet the rules below');
export const confirms = (v, all) => (v && v === all.password ? '' : 'Passwords do not match');
