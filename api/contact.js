// Vercel serverless function for POST /api/contact.
// Each valid lead is written to the function's runtime log (Vercel dashboard → Logs).
// Optional: set LEAD_WEBHOOK_URL (e.g. a Slack, Zapier or Make webhook) to also forward the lead as JSON.
import { validateLead } from '../aws/contact-form/validate.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }

  const v = validateLead(body);
  if (v.spam) return res.status(200).json({ ok: true });
  if (!v.ok) return res.status(400).json(v);

  console.log('LEAD', JSON.stringify(v.lead));

  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      const r = await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v.lead),
      });
      if (!r.ok) console.error('Lead webhook failed', r.status);
    } catch (e) {
      console.error('Lead webhook error', e.message);
    }
  }
  return res.status(200).json({ ok: true });
}
