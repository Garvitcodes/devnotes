import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { HttpError } from '../utils/HttpError.js';

// Put this in front of any route that needs a logged-in user. Sets req.user.
export async function requireAuth(req, res, next) {
  const token = req.cookies?.token;
  if (!token) throw new HttpError(401, 'Not logged in');

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);   // throws if forged or expired
  } catch {
    throw new HttpError(401, 'Session expired, please log in again');
  }

  const user = await User.findById(payload.sub);
  if (!user) throw new HttpError(401, 'Account no longer exists');
  req.user = user;
  next();
}
