import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createPool } from '@vercel/postgres';
import { getSession } from '../utils/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const connectionString = process.env.POSTGRES_URL || process.env.DATABASE_URL;
  if (!connectionString) {
    console.error('Missing POSTGRES_URL or DATABASE_URL environment variable.');
    return res.status(500).json({ error: "Missing database connection string." });
  }

  const pool = createPool({ connectionString });

  if (req.method === 'POST') {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    // Basic email validation
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    try {
      const { rows } = await pool.query(
        'INSERT INTO messages (name, email, message) VALUES ($1, $2, $3) RETURNING *;',
        [name, email, message]
      );
      return res.status(201).json(rows[0]);
    } catch (error) {
      console.error('Error saving message:', error);
      return res.status(500).json({ error: 'Failed to save message' });
    }
  }

  if (req.method === 'GET') {
    const session = getSession(req);
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    try {
      const { rows } = await pool.query(`SELECT * FROM messages ORDER BY created_at DESC;`);
      return res.status(200).json(rows);
    } catch (error) {
      console.error('Error fetching messages:', error);
      return res.status(500).json({ error: 'Failed to fetch messages' });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
