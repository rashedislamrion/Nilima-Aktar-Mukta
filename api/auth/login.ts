import type { VercelRequest, VercelResponse } from '@vercel/node';
import { signToken } from '../utils/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ success: false, message: 'Method not allowed' });
    }

    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const jwtSecret = process.env.JWT_SECRET;
    const dbUrl = process.env.POSTGRES_URL || process.env.DATABASE_URL;

    if (!adminPassword || !jwtSecret || !dbUrl) {
      const missingVars = [];
      if (!adminPassword) missingVars.push('ADMIN_PASSWORD');
      if (!jwtSecret) missingVars.push('JWT_SECRET');
      if (!dbUrl) missingVars.push('POSTGRES_URL or DATABASE_URL');
      
      console.error('Server Configuration Error: Missing environment variables:', missingVars.join(', '));
      return res.status(500).json({ 
        success: false, 
        message: `Missing environment variables: ${missingVars.join(', ')}. Please add them in Vercel Dashboard -> Settings -> Environment Variables.` 
      });
    }

    if (password === adminPassword) {
      const token = signToken({ admin: true });
      
      const isProduction = process.env.VERCEL_ENV === 'production' || process.env.VERCEL_ENV === 'preview';
      const secureAttr = isProduction ? '; Secure' : '';

      res.setHeader('Set-Cookie', `admin_session=${token}; HttpOnly; Path=/; Max-Age=${7 * 24 * 60 * 60}; SameSite=Lax${secureAttr}`);
      
      return res.status(200).json({ success: true });
    }

    return res.status(401).json({ success: false, message: 'Incorrect password' });
  } catch (error) {
    console.error('Unhandled error in /api/auth/login:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
