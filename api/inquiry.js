/**
 * POST /api/inquiry
 * Receives the website inquiry form as JSON and sends it by email via Resend.
 * Requires the RESEND_API_KEY environment variable.
 */
const TO = process.env.INQUIRY_TO || 'cynthiasu@lemesy.com';
const FROM = process.env.INQUIRY_FROM || 'LEMESY Website <website@lemesy.com>';

function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function row(label, value) {
  if (!value) return '';
  return (
    '<tr>' +
    '<td style="padding:8px 14px 8px 0;color:#8a8580;font-size:13px;white-space:nowrap;vertical-align:top">' +
    esc(label) +
    '</td>' +
    '<td style="padding:8px 0;color:#151515;font-size:14px;vertical-align:top">' +
    esc(value) +
    '</td>' +
    '</tr>'
  );
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  let b = req.body;
  if (typeof b === 'string') {
    try { b = JSON.parse(b); } catch (e) { b = {}; }
  }
  b = b || {};

  // honeypot: bots fill the hidden "website" field
  if (String(b.website || '').trim() !== '') {
    res.status(200).json({ ok: true });
    return;
  }

  // The form posts the free-text field as "message". Older revisions used
  // "requirements"; accept both so a half-migrated page can never 400 silently.
  if (!b.message && b.requirements) b.message = b.requirements;

  const required = ['name', 'email', 'product', 'message'];
  const missing = required.filter(function (k) {
    return !String(b[k] || '').trim();
  });
  if (missing.length) {
    res.status(400).json({ ok: false, error: 'Missing required fields', fields: missing });
    return;
  }

  const email = String(b.email).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    res.status(400).json({ ok: false, error: 'Invalid email address' });
    return;
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    res.status(500).json({ ok: false, error: 'Email service is not configured yet' });
    return;
  }

  const name = String(b.name).trim();
  const product = String(b.product).trim();
  const subject = 'Website inquiry — ' + product + ' — ' + name;

  const html =
    '<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;max-width:620px">' +
    '<p style="font-size:13px;color:#8a8580;margin:0 0 6px">NEW INQUIRY · lemesy.com</p>' +
    '<h2 style="font-size:20px;margin:0 0 18px;color:#151515">' + esc(name) + ' · ' + esc(product) + '</h2>' +
    '<table style="border-collapse:collapse;width:100%">' +
    row('Name', name) +
    row('Company', b.company) +
    row('Email', email) +
    row('WhatsApp / Phone', b.phone) +
    row('Product type', product) +
    row('Estimated quantity', b.quantity) +
    row('Requirements', b.message) +
    '</table>' +
    '<p style="font-size:12px;color:#a09a94;margin:22px 0 0">Sent from the LEMESY website inquiry form.</p>' +
    '</div>';

  const payload = {
    from: FROM,
    to: [TO],
    subject: subject,
    html: html,
    reply_to: email,
  };

  if (b.attachment && b.attachment.content) {
    const size = Buffer.byteLength(b.attachment.content, 'base64');
    if (size <= 8 * 1024 * 1024) {
      payload.attachments = [
        {
          filename: b.attachment.filename || 'reference',
          content: b.attachment.content,
        },
      ];
    }
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + key,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const data = await r.json().catch(function () { return {}; });
    if (!r.ok) {
      res.status(502).json({
        ok: false,
        error: (data && (data.message || data.error)) || 'Resend rejected the message',
      });
      return;
    }
    res.status(200).json({ ok: true, id: data && data.id });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'Could not reach the email service' });
  }
};
