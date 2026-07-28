import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createPool } from '@vercel/postgres';
import { getSession } from '../utils/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const session = getSession(req);
  if (!session) return res.status(401).json({ error: 'Unauthorized' });

  const connectionString = process.env.POSTGRES_URL || process.env.DATABASE_URL;
  if (!connectionString) {
    console.error('Missing POSTGRES_URL or DATABASE_URL environment variable.');
    return res.status(500).json({ error: "Missing database connection string." });
  }

  const pool = createPool({ connectionString });

  try {
    const { rows } = await pool.query(`SELECT COUNT(*) as count FROM messages WHERE is_read = FALSE;`);
    return res.status(200).json({ count: parseInt(rows[0].count) });
  } catch (error) {
    console.error('Error fetching unread count:', error);
    return res.status(500).json({ error: 'Failed to fetch unread count' });
  }
}
