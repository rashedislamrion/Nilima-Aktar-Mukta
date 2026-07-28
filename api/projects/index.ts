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

  if (req.method === 'GET') {
    try {
      const { rows } = await pool.query('SELECT * FROM projects ORDER BY display_order ASC, created_at DESC;');
      return res.status(200).json(rows);
    } catch (error) {
      console.error('Error fetching projects:', error);
      return res.status(500).json({ error: 'Failed to fetch projects' });
    }
  }

  if (req.method === 'POST') {
    const session = getSession(req);
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const { title, description, category, image_url, display_order = 0 } = req.body;

    try {
      const { rows } = await pool.query(
        'INSERT INTO projects (title, description, category, image_url, display_order) VALUES ($1, $2, $3, $4, $5) RETURNING *;',
        [title, description || null, category, image_url, display_order]
      );
      return res.status(201).json(rows[0]);
    } catch (error) {
      console.error('Error creating project:', error);
      return res.status(500).json({ error: 'Failed to create project' });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
