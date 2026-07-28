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

  if (req.method === 'PATCH') {
    const { is_read } = req.body;
    try {
      const { rows } = await pool.query(
        'UPDATE messages SET is_read = $1 WHERE id = $2 RETURNING *;',
        [is_read, id]
      );
      if (rows.length === 0) return res.status(404).json({ error: 'Message not found' });
      return res.status(200).json(rows[0]);
    } catch (error) {
      console.error('Error updating message:', error);
      return res.status(500).json({ error: 'Failed to update message' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const { rowCount } = await pool.query('DELETE FROM messages WHERE id = $1;', [id]);
      if (rowCount === 0) return res.status(404).json({ error: 'Message not found' });
      return res.status(200).json({ success: true });
    } catch (error) {
      console.error('Error deleting message:', error);
      return res.status(500).json({ error: 'Failed to delete message' });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
