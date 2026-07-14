import jwt from 'jsonwebtoken';
import { parseCookie } from 'cookie';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-for-dev';

export function signToken(payload: any) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

export function getSession(req: any) {
  const cookies = parseCookie(req.headers.cookie || '');
  const token = cookies.admin_session;
  if (!token) return null;
  return verifyToken(token);
}
