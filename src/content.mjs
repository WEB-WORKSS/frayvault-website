// Shared, single-source content. Every page renders from these so facts stay identical site-wide.

// Product stage, stated once. Matches the AWS Activate description: planning stage, no customers, no launched features.
export const STAGE = {
  pill: 'Pre-launch · Pilot partner applications open',
  short: 'Frayvault is an early-stage company. The product is being designed and built; no features are available to customers yet.',
};

export const POSITIONING =
  'Frayvault is a freight audit platform for mid-sized shippers, freight forwarders and 3PLs that checks every carrier invoice line against contracted rates and shipping documents, so finance teams catch overcharges, duplicate bills and unauthorized fees before they pay.';

export const META_DESCRIPTION =
  'Frayvault is building freight audit software that checks carrier invoices against contracted rates and flags overcharges, duplicates and unauthorized fees.';

export const STATUS = {
  first: { label: 'Planned · first release', cls: 'st-first' },
  later: { label: 'Planned · later release', cls: 'st-later' },
};

export const FEATURES = [
  {
    id: 'extraction', name: 'Invoice extraction', status: 'first', visual: 'document', step: 'Extract',
    what: 'Reads PDF, emailed and scanned carrier invoices and pulls header fields (PRO number, BOL reference, dates, weight, freight class) and every line item into a structured record.',
    benefit: 'No re-keying. Each field keeps a link to where it was found on the page and a confidence score, and low-confidence fields go to a person instead of being guessed.',
    points: ['Native PDFs, email attachments and scanned images', 'Line items, accessorial codes and surcharge percentages', 'Per-field confidence; anything uncertain is routed to review'],
  },
  {
    id: 'matching', name: 'Rate matching', status: 'first', visual: 'table', step: 'Match & check',
    what: 'Links each invoice to its shipment (BOL, PRO, proof of delivery) and to the rate agreement in force on the ship date, then recalculates the expected linehaul, fuel surcharge and accessorials.',
    benefit: 'You see billed against contracted for every line, with the contract clause that produced the expected amount.',
    points: ['Lane, effective-date and tariff-version aware', 'Fuel surcharge tables and per-mile schedules', 'Expected amounts are calculated by rules, not estimated by AI'],
  },
  {
    id: 'flags', name: 'Anomaly flags', status: 'first', visual: 'queue', step: 'Match & check',
    what: 'Detects duplicate and re-billed invoices, accessorials not supported by the BOL or POD, fuel surcharges outside the contracted table and linehaul billed at the wrong rate.',
    benefit: 'Reviewers work a short queue of specific, explained discrepancies instead of re-checking every invoice by hand.',
    points: ['Duplicates across PRO, BOL and amount', 'Detention, liftgate, inside and residential delivery checks', 'Each flag shows its evidence and dollar impact'],
  },
  {
    id: 'disputes', name: 'Dispute drafts', status: 'later', visual: 'email', step: 'Dispute & track',
    what: 'For each confirmed discrepancy, drafts a claim email to the carrier that cites the invoice line, the contract clause and the supporting documents.',
    benefit: 'Disputes go out the same week, consistently worded and complete, without someone assembling evidence from three systems.',
    points: ['Evidence attached and cited line by line', 'Reviewer edits and sends from their own mailbox', 'Status tracked until the carrier credits or rejects'],
  },
  {
    id: 'savings', name: 'Savings dashboard', status: 'later', visual: 'chart', step: 'Dispute & track',
    what: 'Tracks amounts identified, disputed and recovered by carrier and lane, and shows which error types recur.',
    benefit: 'Procurement and finance see which carriers and lanes leak money, which informs the next rate negotiation.',
    points: ['Identified vs. disputed vs. recovered', 'By carrier, lane and error type', 'Exportable for AP and procurement reviews'],
  },
];

export const STEPS = [
  { n: 1, name: 'Connect', text: 'Upload or forward carrier invoices, rate agreements and shipping documents (BOL, POD). TMS and ERP connections through an API are planned.' },
  { n: 2, name: 'Extract', text: 'Invoice fields and line items are read into structured data. Each field carries a confidence score; uncertain values are held for a person to confirm.' },
  { n: 3, name: 'Match & check', text: 'Each invoice is linked to its shipment and the agreement in force on the ship date. Expected charges are recalculated and every difference is flagged with its evidence.' },
  { n: 4, name: 'Review', text: 'Your team approves clean invoices for payment and accepts, adjusts or dismisses each flag. Nothing is disputed or paid without a person deciding.' },
  { n: 5, name: 'Dispute & track', text: 'Accepted discrepancies become draft claims to the carrier. Credits and rejections are tracked by carrier and lane.' },
];

export const SEGMENTS = [
  { id: 'shippers', name: 'Mid-sized shippers', who: 'Manufacturers, distributors and retailers paying dozens of carriers without a dedicated freight audit team.',
    problem: 'AP pays freight invoices on a spot-check basis because nobody has time to match every charge to the rate sheet.',
    use: 'Route all carrier invoices through Frayvault before payment; AP releases verified invoices and reviews only the flagged ones.',
    benefit: 'Full coverage of freight spend without adding headcount, and an evidence trail for every short-pay.' },
  { id: 'forwarders', name: 'Freight forwarders', who: 'Forwarders buying capacity from many carriers and re-billing customers.',
    problem: 'Carrier overcharges that slip through either erode margin or get passed on to customers and damage trust.',
    use: 'Check carrier costs against buy rates before they are paid and before customer invoices are issued.',
    benefit: 'Protected margin per shipment and cleaner customer billing.' },
  { id: '3pls', name: 'Third-party logistics providers', who: '3PLs managing freight spend on behalf of multiple shipper clients, each with its own contracts.',
    problem: 'Auditing many clients’ contracts and carriers by hand does not scale, and errors are hard to explain to clients.',
    use: 'Keep each client’s agreements separate, audit invoices per client, and share explained results.',
    benefit: 'Audit as a reportable service to clients, with consistent rules across accounts.' },
  { id: 'finance', name: 'Logistics finance & AP teams', who: 'Controllers, AP leads and freight-payment analysts accountable for freight spend accuracy.',
    problem: 'Discrepancies surface weeks after payment, when recovery is slow and evidence is scattered.',
    use: 'Use the review queue as the approval step for freight invoices, with dispute drafts and recovery tracking.',
    benefit: 'Errors caught before payment, with a clear record for month-end and audit.' },
];

export const SAFEGUARDS = [
  { name: 'Every flag is traceable', text: 'Each flag links to the invoice line, the contract clause and the shipping document it relies on. No unexplained scores.' },
  { name: 'People make the decisions', text: 'Frayvault recommends; a reviewer approves payment, accepts or dismisses a flag, and sends any dispute.' },
  { name: 'Calculations are rules, not guesses', text: 'Expected charges come from deterministic rate rules. AI helps read documents and contracts; it does not decide what you owe.' },
  { name: 'Missing data stays missing', text: 'If a field is unreadable or absent, the invoice is held for review. The system never fills in a value it cannot see.' },
  { name: 'Your documents stay yours', text: 'The planned design keeps each customer’s data separate and encrypted, and does not use it to train shared models.' },
  { name: 'A complete audit trail', text: 'Every extraction, rule change, approval and dispute is planned to be logged with who did it and when.' },
];

// AWS: all services are PROPOSED. Nothing is deployed. Never present these as live.
export const AWS = [
  { name: 'Amazon Textract', role: 'Extracts tables, line items and key fields from PDF and scanned invoices and shipping documents.' },
  { name: 'Amazon Bedrock', role: 'Interprets contract language into structured rate rules for human confirmation, and drafts dispute emails from confirmed findings.' },
  { name: 'AWS Lambda', role: 'Runs the audit pipeline steps: intake, extraction, matching, rule checks and notifications.' },
  { name: 'Amazon S3', role: 'Stores original invoices, contracts, BOLs and PODs, encrypted at rest.' },
  { name: 'Amazon DynamoDB', role: 'Holds rate rules, extracted invoice records, audit results and the action history.' },
  { name: 'Amazon API Gateway', role: 'Exposes the integration API for TMS and ERP systems and for invoice intake.' },
];

export const STATS = [
  { figure: '$2.4 trillion', text: 'U.S. business logistics costs, equal to 7.8% of national GDP, as reported in CSCMP’s 2026 State of Logistics Report.',
    source: 'CSCMP, State of Logistics Report 2026', url: 'https://cscmp.org/CSCMP/Educate/State_of_Logistics_Report.aspx' },
  { figure: '$2.336 per mile', text: 'Average cost to operate a truck in 2025, up 3.4% from 2024 and the highest since ATRI began the analysis in 2016.',
    source: 'Transport Topics, reporting ATRI’s Operational Costs of Trucking (July 2026)', url: 'https://www.ttnews.com/articles/atri-truck-costs-2025' },
];

export const CONTRAST = [
  ['Invoices are spot-checked; most are paid as billed.', 'Every invoice line is checked against the agreement in force.'],
  ['Rate sheets live in PDFs and inboxes.', 'Contract terms become explicit rules a person has confirmed.'],
  ['Duplicates are noticed only if someone remembers the PRO.', 'Re-bills are matched by PRO, BOL and amount automatically.'],
  ['Accessorials are paid unless they look odd.', 'Each accessorial is checked against the BOL and POD.'],
  ['Disputes are written from scratch, weeks later.', 'Evidence-backed claim drafts are ready when the flag is accepted.'],
  ['Recoveries are not tracked by carrier or lane.', 'Identified, disputed and recovered amounts are reported by carrier and lane.'],
];

export const COMPARISON = {
  cols: ['Manual review & spreadsheets', 'Generic invoice OCR / AP automation', 'Frayvault (planned)'],
  rows: [
    ['Reads scanned and PDF carrier invoices', 'Re-keyed by hand', 'Yes', 'Yes'],
    ['Knows contracted rates by lane and effective date', 'Depends on the analyst', 'Not freight-specific', 'Yes'],
    ['Checks accessorials against BOL and POD', 'Occasionally', 'No', 'Yes'],
    ['Fuel surcharge checked against the contract table', 'Rarely', 'No', 'Yes'],
    ['Detects duplicates and re-bills', 'If noticed', 'Exact matches only', 'PRO, BOL and amount'],
    ['Explains each discrepancy with evidence', 'In notes, if at all', 'No', 'Yes'],
    ['Drafts carrier disputes', 'Written manually', 'No', 'Yes (later release)'],
    ['Coverage of invoice volume', 'A sample', 'All, without freight checks', 'All, line by line'],
  ],
};

export const AI_DOES = [
  'Reads invoice and shipping-document layouts it has not seen before',
  'Turns contract language into proposed rate rules for a person to confirm',
  'Explains why a flag was raised, in plain language, from the calculated result',
  'Drafts dispute emails from findings a reviewer has accepted',
];
export const AI_DOES_NOT = [
  'Fill in missing or unreadable values',
  'Decide what you owe; expected charges come from confirmed rules',
  'Send disputes or approve payments on its own',
  'Use your documents to train shared models (planned policy)',
];

export const PLANS = [
  { id: 'pilot', name: 'Pilot partner', price: 'By agreement', unit: '', blurb: 'For a small number of companies that want to shape the product on their own invoices.',
    items: ['Your contracts and invoices, audited with our team', 'Direct line to the founders', 'Influence over what ships first', 'Terms agreed per partner'], cta: 'Apply to pilot' },
  { id: 'starter', name: 'Starter', price: '$490', unit: '/ month', blurb: 'For shippers with a handful of carriers.',
    items: ['Up to 750 invoices a month', 'Up to 10 carrier agreements', 'Extraction, rate matching and flags', 'Review queue and audit trail'], cta: 'Request early access' },
  { id: 'growth', name: 'Growth', price: '$1,290', unit: '/ month', featured: true, blurb: 'For multi-carrier shippers, forwarders and 3PLs.',
    items: ['Up to 3,000 invoices a month', 'Unlimited carrier agreements', 'Dispute drafts and savings dashboard', 'TMS / ERP integration API'], cta: 'Request early access' },
  { id: 'enterprise', name: 'Enterprise', price: 'Custom', unit: '', blurb: 'For high volumes, multiple entities or 3PL client portfolios.',
    items: ['Volume-based pricing', 'Multiple entities and client separation', 'Custom integrations', 'Security review support'], cta: 'Talk to us' },
];

export const PLAN_MATRIX = [
  ['Invoices per month', 'Scoped with you', '750', '3,000', 'Custom'],
  ['Carrier agreements', 'Scoped with you', '10', 'Unlimited', 'Unlimited'],
  ['Invoice extraction', '✓', '✓', '✓', '✓'],
  ['Rate matching & anomaly flags', '✓', '✓', '✓', '✓'],
  ['Review queue & audit trail', '✓', '✓', '✓', '✓'],
  ['Dispute drafts', 'As released', '—', '✓', '✓'],
  ['Savings dashboard', 'As released', '—', '✓', '✓'],
  ['TMS / ERP integration API', 'As released', '—', '✓', '✓'],
  ['Multiple entities / 3PL client separation', '—', '—', '—', '✓'],
];

export const FAQ = [
  ['Can I use Frayvault today?', 'Not yet. Frayvault is in the planning and early build stage, and no features are available to customers. We are speaking with prospective pilot partners now; the demo shows the intended workflow on sample data.'],
  ['Does Frayvault replace our freight payment provider?', 'No. Frayvault is an audit step before payment. Your existing AP or freight-payment process still pays carriers; Frayvault tells it which invoices are correct and which need attention.'],
  ['Which freight modes will it cover?', 'The first release is aimed at LTL and truckload invoices, where accessorials, fuel surcharges and duplicate bills cause most discrepancies. Other modes will follow based on pilot demand.'],
  ['How does the AI decide whether a charge is wrong?', 'It does not. Contract terms become explicit rules that a person confirms, and expected charges are calculated from those rules. AI helps read documents, propose rules and explain results.'],
  ['What happens to our contracts and invoices?', 'In the planned design, documents are stored encrypted, kept separate per customer, and not used to train shared models. See the Security page for what is and is not built yet.'],
  ['Are the prices final?', 'No. The prices shown are proposed and will be confirmed before launch. Nothing is available for purchase yet.'],
];
