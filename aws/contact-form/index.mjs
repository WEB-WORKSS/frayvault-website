// AWS Lambda handler for POST /api/contact (API Gateway HTTP API, payload v2).
// Sends each lead by email through Amazon SES. Deploy notes: see README.md, "Contact form backend".
// Required env: CONTACT_TO (inbox that receives leads), CONTACT_FROM (SES-verified sender on your domain),
// ALLOWED_ORIGIN (e.g. https://www.yourdomain.com).
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { validateLead } from './validate.mjs';

const ses = new SESv2Client({});
const origin = process.env.ALLOWED_ORIGIN || '';

const res = (status, body) => ({
  statusCode: status,
  headers: { 'Content-Type': 'application/json', ...(origin ? { 'Access-Control-Allow-Origin': origin } : {}) },
  body: JSON.stringify(body),
});

export async function handler(event) {
  if (event.requestContext?.http?.method === 'OPTIONS') return res(204, {});
  let body;
  try { body = JSON.parse(event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString() : event.body || '{}'); }
  catch { return res(400, { ok: false, error: 'Invalid JSON' }); }

  const v = validateLead(body);
  if (v.spam) return res(200, { ok: true }); // silently accept bots
  if (!v.ok) return res(400, v);

  const l = v.lead;
  const text = Object.entries(l).map(([k, val]) => `${k}: ${val}`).join('\n');
  await ses.send(new SendEmailCommand({
    FromEmailAddress: process.env.CONTACT_FROM,
    Destination: { ToAddresses: [process.env.CONTACT_TO] },
    ReplyToAddresses: [l.email],
    Content: { Simple: { Subject: { Data: `Early access request: ${l.company} (${l.plan})` }, Body: { Text: { Data: text } } } },
  }));
  return res(200, { ok: true });
}
