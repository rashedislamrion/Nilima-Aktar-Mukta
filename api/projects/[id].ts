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

  const session = getSession(req);
  if (!session) return res.status(401).json({ error: 'Unauthorized' });

  const { id } = req.query;

  if (req.method === 'PUT') {
    const { title, description, category, image_url, display_order } = req.body;
    try {
      const { rows } = await pool.query(
        'UPDATE projects SET title = $1, description = $2, category = $3, image_url = $4, display_order = $5 WHERE id = $6 RETURNING *;',
        [title, description || null, category, image_url, display_order, id]
      );
      if (rows.length === 0) return res.status(404).json({ error: 'Project not found' });
      return res.status(200).json(rows[0]);
    } catch (error) {
      console.error('Error updating project:', error);
      return res.status(500).json({ error: 'Failed to update project' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const { rowCount } = await pool.query('DELETE FROM projects WHERE id = $1;', [id]);
      if (rowCount === 0) return res.status(404).json({ error: 'Project not found' });
      return res.status(200).json({ success: true });
    } catch (error) {
      console.error('Error deleting project:', error);
      return res.status(500).json({ error: 'Failed to delete project' });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
