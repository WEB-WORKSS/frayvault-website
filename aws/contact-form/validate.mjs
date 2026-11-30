// Shared lead validation, used by the local server and the AWS Lambda handler.
const PLANS = ['pilot', 'starter', 'growth', 'enterprise', 'unsure'];
const TYPES = ['shipper', 'forwarder', '3pl', 'other'];
const VOLUMES = ['<250', '250-750', '750-3000', '3000+', 'unknown'];

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function validateLead(body) {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid request' };
  if (body.website) return { ok: false, spam: true, error: 'Rejected' }; // honeypot
  const lead = {
    name: str(body.name, 120),
    email: str(body.email, 200).toLowerCase(),
    company: str(body.company, 160),
    role: str(body.role, 120),
    companyType: str(body.companyType, 20),
    volume: str(body.volume, 20),
    plan: PLANS.includes(body.plan) ? body.plan : 'unsure',
    message: str(body.message, 3000),
    page: str(body.page, 200),
    consent: body.consent === true,
  };
  if (lead.name.length < 2) return { ok: false, error: 'Name is required' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) return { ok: false, error: 'A valid email is required' };
  if (lead.company.length < 2) return { ok: false, error: 'Company is required' };
  if (!TYPES.includes(lead.companyType)) return { ok: false, error: 'Company type is required' };
  if (!VOLUMES.includes(lead.volume)) return { ok: false, error: 'Volume is required' };
  if (!lead.consent) return { ok: false, error: 'Consent is required' };
  return { ok: true, lead: { ...lead, receivedAt: new Date().toISOString() } };
}
