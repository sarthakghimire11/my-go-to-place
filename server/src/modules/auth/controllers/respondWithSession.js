import { startSession } from '../tokens/session.service.js';

export async function respondWithSession(res, user, status = 200) {
  const accessToken = await startSession(res, user);
  res.status(status).json({ accessToken, user: user.toPublic() });
}
