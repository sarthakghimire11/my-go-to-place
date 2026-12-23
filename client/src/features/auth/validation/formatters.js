/** Cleans input as the person types or leaves a field. */
export const phoneInput = (v) => v.replace(/(?!^\+)[^\d]/g, '').slice(0, 16);
export const tidyName = (v) => v.trim().replace(/\s+/g, ' ').replace(/(^|\s)\p{Ll}/gu, (c) => c.toUpperCase());
