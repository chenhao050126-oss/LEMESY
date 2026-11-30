/**
 * POST /api/track
 * Receives lightweight interaction events from the site (WhatsApp clicks, inquiry submits).
 * Logs them to the Vercel runtime log so the event plumbing can be verified end to end.
 * A third-party destination (Google Analytics 4 or Microsoft Clarity) is wired in
 * assets/main.js — when one of those is enabled, the same events are forwarded there
 * and its dashboard becomes the reporting surface.
 */
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  if (!body || typeof body !== 'object') body = {};

  const name = String(body.n || '').slice(0, 64);
  const page = String(body.p && body.p.page ? body.p.page : body.u || '').slice(0, 120);
  const where = String(body.p && body.p.location ? body.p.location : '').slice(0, 32);

  if (!name) {
    res.status(400).json({ ok: false, error: 'Missing event name' });
    return;
  }

  // One line per event in the Vercel runtime log, easy to eyeball or pipe out later.
  console.log('[event] ' + JSON.stringify({
    n: name,
    where: where,
    page: page,
    ref: String(body.p && body.p.ref ? body.p.ref : '').slice(0, 120),
    t: new Date().toISOString()
  }));

  res.status(204).end();
};
