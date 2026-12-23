import { LIMITS, OTP_PURPOSES } from '../../../config/constants.js';
import { Otp } from '../../../models/Otp.js';
import { User } from '../../../models/User.js';
import { sendAlreadyRegisteredEmail, sendOtpEmail } from '../../../services/email/index.js';
import { AppError } from '../../../utils/AppError.js';
import { generateOtp, hashOtp } from '../../../utils/crypto.js';
import { isUnfinishedRestaurant } from '../services/provenEmail.js';

/** Stores a new code only if the cooldown has passed, in one atomic operation. */
async function storeCode(email, purpose, code) {
  const now = Date.now();
  const cooledDown = new Date(now - LIMITS.otpResendSeconds * 1000);
  try {
    await Otp.findOneAndUpdate(
      { email, purpose, sentAt: { $lte: cooledDown } },
      {
        codeHash: hashOtp(email, code),
        attempts: 0,
        verified: false,
        sentAt: new Date(now),
        expiresAt: new Date(now + LIMITS.otpTtlMinutes * 60_000),
      },
      { upsert: true },
    );
  } catch (error) {
    // A recent code exists, so the upsert collided with the unique index.
    if (error.code === 11000) {
      throw new AppError(429, `Please wait ${LIMITS.otpResendSeconds} seconds before requesting a new code`);
    }
    throw error;
  }
}

/** If delivery fails for good, the person may ask again straight away. */
const releaseCooldown = (email, purpose) => Otp.updateOne({ email, purpose }, { sentAt: new Date(0) });

/** Answers the same whether or not the email is registered (no account enumeration). */
export async function issueOtp(email, purpose) {
  const code = generateOtp();
  await storeCode(email, purpose, code);
  const user = await User.findOne({ email }, 'role').lean();

  let delivery = null;
  if (purpose === OTP_PURPOSES.REGISTER) {
    // An unfinished sign-up needs a code again, so it can be completed.
    const taken = user && !(await isUnfinishedRestaurant(user));
    delivery = taken ? sendAlreadyRegisteredEmail(email) : sendOtpEmail(email, code, purpose);
  } else if (user) {
    delivery = sendOtpEmail(email, code, purpose);
  }
  // Not awaited: the response stays fast and its timing reveals nothing.
  delivery?.then((delivered) => !delivered && releaseCooldown(email, purpose)).catch(() => {});
}
