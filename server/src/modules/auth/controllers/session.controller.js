import { User } from '../../../models/User.js';
import { unauthorized } from '../../../utils/AppError.js';
import { clearRefreshCookie, REFRESH_COOKIE } from '../tokens/refreshCookie.js';
import { endAllSessions, endSession, rotateSession } from '../tokens/session.service.js';

export async function refresh(req, res) {
  const { user, accessToken } = await rotateSession(res, req.cookies[REFRESH_COOKIE]);
  res.json({ accessToken, user: user.toPublic() });
}

export async function logout(req, res) {
  await endSession(res, req.cookies[REFRESH_COOKIE]);
  res.status(204).end();
}

export async function logoutEverywhere(req, res) {
  await endAllSessions(req.user.id);
  clearRefreshCookie(res);
  res.status(204).end();
}

export async function me(req, res) {
  const user = await User.findById(req.user.id);
  if (!user) throw unauthorized();
  res.json({ user: user.toPublic() });
}
