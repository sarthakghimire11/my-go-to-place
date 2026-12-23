/**
 * Turns the password into a PBKDF2 digest before it leaves the browser, so the
 * real password never appears in a request. The server bcrypts the digest again.
 * HTTPS is still required: whoever captures the digest could replay it.
 */
const ITERATIONS = 210_000;

const toHex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('');

export async function derivePasswordKey(email, password) {
  if (!globalThis.crypto?.subtle) throw new Error('A secure (HTTPS or localhost) connection is required');
  const encode = (value) => new TextEncoder().encode(value);
  const key = await crypto.subtle.importKey('raw', encode(password), 'PBKDF2', false, ['deriveBits']);
  const salt = encode(`my-go-to-place:v1:${email.trim().toLowerCase()}`);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS }, key, 256);
  return toHex(bits);
}
