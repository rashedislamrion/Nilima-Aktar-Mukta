import type { VercelRequest, VercelResponse } from '@vercel/node';
import { put } from '@vercel/blob';
import { getSession } from './utils/auth.js';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.error('Missing BLOB_READ_WRITE_TOKEN environment variable.');
    return res.status(500).json({ error: "Missing BLOB_READ_WRITE_TOKEN environment variable. Run 'vercel env pull .env.local' or check Vercel dashboard." });
  }

  const session = getSession(req);
  if (!session) return res.status(401).json({ error: 'Unauthorized' });

  const contentType = req.headers['content-type'];
  if (!contentType || !contentType.startsWith('image/')) {
    return res.status(400).json({ error: 'Invalid file type. Only image files are allowed.' });
  }

  const contentLength = parseInt(req.headers['content-length'] || '0', 10);
  if (contentLength > 10 * 1024 * 1024) { // 10MB
    return res.status(400).json({ error: 'File size exceeds the 10MB limit.' });
  }

  try {
    const filename = (req.query.filename as string) || `upload-${Date.now()}`;
    const blob = await put(filename, req, {
      access: 'public',
    });
    return res.status(200).json(blob);
  } catch (error) {
    console.error('Error uploading file:', error);
    return res.status(500).json({ error: 'Failed to upload file' });
  }
}
