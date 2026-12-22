import { env } from '../config/env.js';

/** "Now" in the restaurants' time zone, independent of the server's clock settings. */
export function localNow() {
  const shifted = new Date(Date.now() + env.utcOffsetMinutes * 60_000);
  return { date: shifted.toISOString().slice(0, 10), hour: shifted.getUTCHours() };
}
