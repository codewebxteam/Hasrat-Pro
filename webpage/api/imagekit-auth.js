import crypto from 'node:crypto';

/**
 * Server-only ImageKit upload authentication endpoint (Vercel Serverless Function).
 * Reads `IMAGEKIT_PRIVATE_KEY` and `IMAGEKIT_PUBLIC_KEY` from server environment variables.
 */
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;

  if (!privateKey || !publicKey) {
    return res.status(500).json({
      error: 'ImageKit server credentials are not configured in environment variables.',
    });
  }

  const token = typeof req.query?.token === 'string' && req.query.token
    ? req.query.token
    : crypto.randomUUID();
  const expire = Math.floor(Date.now() / 1000) + 1800; // 30 minutes (< 1 hr ImageKit limit)
  const signature = crypto
    .createHmac('sha1', privateKey)
    .update(`${token}${expire}`)
    .digest('hex');

  return res.status(200).json({
    token,
    expire,
    signature,
    publicKey,
  });
}
