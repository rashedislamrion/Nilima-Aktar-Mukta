import type { VercelRequest, VercelResponse } from '@vercel/node';
import { signToken } from '../utils/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { password } = req.body;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword || !process.env.JWT_SECRET) {
    console.error('Server Configuration Error: Missing ADMIN_PASSWORD or JWT_SECRET environment variables.');
    return res.status(500).json({ success: false, message: "Missing ADMIN_PASSWORD or JWT_SECRET environment variable. Run 'vercel env pull .env.local' or check Vercel dashboard." });
  }

  if (password === adminPassword) {
    try {
      const token = signToken({ admin: true });
      
      const isProduction = process.env.VERCEL_ENV === 'production' || process.env.VERCEL_ENV === 'preview';
      const secureAttr = isProduction ? '; Secure' : '';

      res.setHeader('Set-Cookie', `admin_session=${token}; HttpOnly; Path=/; Max-Age=${7 * 24 * 60 * 60}; SameSite=Lax${secureAttr}`);
      
      return res.status(200).json({ success: true });
    } catch (err) {
      console.error('Error signing token or setting cookie:', err);
      return res.status(500).json({ success: false, message: 'Internal server error' });
    }
  }

  return res.status(401).json({ success: false, message: 'Incorrect password' });
}
