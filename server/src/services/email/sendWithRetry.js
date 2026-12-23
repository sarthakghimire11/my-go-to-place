import { LIMITS } from '../../config/constants.js';
import { deliver } from './transport.js';

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Resolves true once delivered, false after the last attempt fails. */
export async function sendWithRetry(message, attempts = LIMITS.emailAttempts) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await deliver(message);
      return true;
    } catch (error) {
      console.error(`Email attempt ${attempt}/${attempts} failed: ${error.message}`);
      if (attempt < attempts) await pause(1000 * attempt);
    }
  }
  return false;
}
