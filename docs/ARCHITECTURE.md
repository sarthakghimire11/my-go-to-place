# Architecture and design decisions

## Request lifecycle
`helmet → CORS → compression → origin check → rate limit → body parser → cookies → sanitize → router → authenticate → requireRole → validate → handler → error handler`

For file uploads, Multer runs in the route before validation.

## Data model
| Collection | Purpose | Key indexes |
|---|---|---|
| users | Login identity for both roles | unique `email` |
| restaurants | Public profile, one per restaurant user | unique `owner` |
| posts | Photo posts | `restaurant + createdAt` |
| menuitems | Dishes | `restaurant + category`, `isSignature` |
| diningtables | Tables | unique `restaurant + label` |
| reservations | Bookings | unique `table + date + hour` and `customer + date + hour` while active |
| otps | One code per email and purpose | unique, TTL expiry |
| sessions | Hashed refresh tokens | unique hash, TTL expiry |

## Authentication
1. **OTP:** 6 digits from `crypto.randomInt`, stored as HMAC-SHA256 with a server pepper, 10 minute expiry, 5 attempts, 60 second resend cooldown.
2. **Verification token:** a correct code returns a short JWT that can be spent once.
3. **Passwords:** bcrypt, 12 rounds, salt generated per password.
4. **Access token:** signed JWT (15 minutes) kept in memory, sent as `Authorization: Bearer`.
5. **Refresh token:** random value in an `httpOnly`, `SameSite=Strict` cookie. Only its SHA-256 is stored. It is rotated on every use, and reuse ends the whole session family (after a 10 second grace for parallel tabs).
6. **Lockout:** 5 wrong passwords lock the account for 15 minutes.

## Threats and defences
| Threat | Defence |
|---|---|
| Brute force | Rate limits, lockout, OTP attempt cap |
| Account enumeration | Same OTP and login responses, dummy bcrypt compare |
| NoSQL injection | Zod types plus mongo-sanitize |
| Mass assignment | Zod drops unknown fields |
| Access to others' data | Restaurant and customer ids come from the token, and queries are scoped |
| Token theft through XSS | Refresh token is httpOnly, access token is never stored, React escapes output |
| CSRF | SameSite cookie, origin check, Bearer header for data routes |
| Malicious uploads | Type and size limit, re-encoded by Sharp, random file names |
| Regex denial of service | Search input is escaped and length limited |

## Trade-offs
- **Access tokens are not checked against the database.** Reads stay fast, but a logged-out token stays valid for up to 15 minutes.
- **`coverImage` is copied onto the restaurant.** The feed needs one query. It is refreshed when posts change.
- **Double booking is prevented by a unique index,** not by "check then insert", which two simultaneous requests could both pass.
- **Feature folders** keep each workflow together. Services exist where there is real logic, and simple CRUD stays in the route file.

## Questions to be ready for
Answer each in your own words, with the file open.

1. Why is the access token in memory and the refresh token in a cookie? (`client/src/api/client.js`, `server/src/modules/auth/token.service.js`)
2. What happens if someone replays an old refresh token?
3. Why hash OTPs with a pepper instead of plain SHA-256? (`server/src/utils/crypto.js`)
4. How are two simultaneous bookings handled? (`server/src/models/Reservation.js`)
5. Why can't a restaurant delete another restaurant's post? (`server/src/modules/owner/`)
6. What does Sharp protect against? (`server/src/services/storage/index.js`)
7. Why is a route guard in React not enough on its own? (`client/src/routes/guards.jsx`)
