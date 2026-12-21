import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { HttpError } from '../utils/HttpError.js';

const WEEK = 7 * 24 * 60 * 60 * 1000;
const cookieOptions = {
  httpOnly: true,                                   // JavaScript in the browser can't read it
  secure: process.env.NODE_ENV === 'production',    // HTTPS only in production
  sameSite: 'lax',                                  // basic CSRF protection
  maxAge: WEEK,
};

// Create a signed token for this user and put it in a cookie
function sendToken(res, user) {
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, cookieOptions);
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (await User.exists({ email })) throw new HttpError(409, 'Email already registered');
  const passwordHash = await bcrypt.hash(password, 12);   // never store the password itself
  const user = await User.create({ name, email, passwordHash });
  sendToken(res, user);
  res.status(201).json(user);
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  // Same message for "no such user" and "wrong password", so attackers can't probe emails
  if (!ok) throw new HttpError(401, 'Invalid email or password');
  sendToken(res, user);
  res.json(user);
}

export function logout(req, res) {
  res.clearCookie('token', { ...cookieOptions, maxAge: undefined });
  res.status(204).end();
}

export function me(req, res) {
  res.json(req.user);                               // set by requireAuth
}
