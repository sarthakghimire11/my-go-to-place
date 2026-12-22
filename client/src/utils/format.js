export const price = (value) => `Rs ${Number(value).toLocaleString('en-IN')}`;
export const hourLabel = (hour) => `${((hour + 11) % 12) + 1}:00 ${hour % 24 < 12 ? 'AM' : 'PM'}`;
export const fullName = (p) => `${p?.firstName ?? ''} ${p?.lastName ?? ''}`.trim();

/** Today's date in the browser's time zone as YYYY-MM-DD, optionally shifted by days. */
export function localDate(offsetDays = 0) {
  const date = new Date(Date.now() + offsetDays * 86_400_000);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}
