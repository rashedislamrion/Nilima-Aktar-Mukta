import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSession } from '../utils/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  if (!process.env.JWT_SECRET) {
    console.error('Missing JWT_SECRET environment variable.');
    return res.status(500).json({ error: "Missing JWT_SECRET environment variable. Run 'vercel env pull .env.local' or check Vercel dashboard." });
  }

  const session = getSession(req);
  if (session) {
    return res.status(200).json({ authenticated: true });
  }

  return res.status(401).json({ authenticated: false });
}
