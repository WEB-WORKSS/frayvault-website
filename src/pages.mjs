import { esc, page, pageHero, ctaBand, statusBadge } from './layout.mjs';
import { STAGE, POSITIONING, STATUS, FEATURES, STEPS, SEGMENTS, SAFEGUARDS, AWS, STATS, CONTRAST, COMPARISON, AI_DOES, AI_DOES_NOT, PLANS, PLAN_MATRIX, FAQ } from './content.mjs';
import { heroVisual, VISUALS, flowDiagram, aiExchange } from './visuals.mjs';

// ---------- shared blocks ----------
const initials = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const avatar = (f) => f.photo
  ? `<img class="founder-photo" src="${esc(f.photo)}" alt="${esc(f.name)}" width="120" height="120" loading="lazy">`
  : `<span class="founder-mono" aria-hidden="true">${esc(initials(f.name))}</span>`;

// Prominent leadership block, used on Home and About.
const founderBlock = (cfg, { heading = true, link = true } = {}) => !cfg.founders.length ? '' : `<div class="founders">${cfg.founders.map((f) => `<article class="founder reveal">
  ${avatar(f)}
  <div class="founder-body">
    <p class="founder-role">${esc(f.title)}</p>
    <h3 class="founder-name">${esc(f.name)}</h3>
    ${f.bio ? `<p class="founder-bio">${esc(f.bio)}</p>` : ''}
    <div class="founder-links">${f.linkedin ? `<a class="btn btn-secondary btn-sm" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}${link ? `<a class="arrow-link" href="/about/#team">About the team</a>` : ''}</div>
  </div>
</article>`).join('')}</div>`;
const statsBlock = () => `<div class="stats">
  ${STATS.map((s) => `<div class="stat reveal"><div class="stat-fig">${esc(s.figure)}</div><p>${esc(s.text)}</p><p class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a></p></div>`).join('')}
  <p class="stats-note">These figures describe the U.S. freight market as a whole. They are not Frayvault results or customer data.</p>
</div>`;

const contrastBlock = (cfg) => `<div class="contrast reveal" role="table" aria-label="Today versus with ${esc(cfg.name)}">
  <div class="contrast-row contrast-head" role="row"><div role="columnheader">Today</div><div role="columnheader">With ${esc(cfg.name)}</div></div>
  ${CONTRAST.map(([a, b]) => `<div class="contrast-row" role="row"><div role="cell">${esc(a)}</div><div role="cell">${esc(b)}</div></div>`).join('')}
</div>`;

const comparisonTable = () => `<div class="table-scroll reveal"><table class="compare">
  <caption class="sr-only">How Frayvault compares with current methods</caption>
  <thead><tr><th scope="col">Capability</th>${COMPARISON.cols.map((c, i) => `<th scope="col"${i === 2 ? ' class="us"' : ''}>${esc(c)}</th>`).join('')}</tr></thead>
  <tbody>${COMPARISON.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="us">${esc(r[3])}</td></tr>`).join('')}</tbody>
</table></div>
<p class="caption-note">Compared with common methods, not named products. Frayvault capabilities are planned and not yet available.</p>`;

const segmentCards = () => `<div class="segments">${SEGMENTS.map((s) => `<article class="segment reveal">
  <h3>${esc(s.name)}</h3><p>${esc(s.who)}</p><p><strong>Problem:</strong> ${esc(s.problem)}</p>
  <a class="arrow-link" href="/solutions/#${s.id}">How they would use it</a></article>`).join('')}</div>`;

const guardsBlock = () => `<div class="guards">${SAFEGUARDS.map((g, i) => `<div class="guard reveal"><h3><span>0${i + 1}</span>${esc(g.name)}</h3><p>${esc(g.text)}</p></div>`).join('')}</div>`;

const awsCards = (light = false) => `<div class="aws-grid${light ? ' light' : ''}">${AWS.map((a) => `<div class="aws reveal"><h3>${esc(a.name)}<span class="tagp">Planned</span></h3><p>${esc(a.role)}</p></div>`).join('')}</div>`;

const aiBlock = () => `<div class="ai-grid">
  <div class="reveal">
    <p class="eyebrow">How the AI is used</p>
    <h2>AI reads and explains. Rules calculate. People decide.</h2>
    <p class="lead">Freight invoices and rate agreements are messy documents, which is where AI helps most. The amount you owe is never left to a model.</p>
    <div class="does">
      <div class="yes"><h3>What the AI does</h3><ul>${AI_DOES.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="no"><h3>What it does not do</h3><ul>${AI_DOES_NOT.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </div>
  </div>
  <div class="reveal">${aiExchange()}</div>
</div>`;

const faqBlock = () => `<div class="faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;

const featureRows = () => FEATURES.map((f) => `<article class="feature" id="${f.id}">
  <div class="feature-copy reveal">
    <div class="feature-meta">${statusBadge(STATUS, f.status)}<span class="wf">Workflow step: ${esc(f.step)}</span></div>
    <h3>${esc(f.name)}</h3>
    <p class="what">${esc(f.what)}</p>
    <p class="benefit">${esc(f.benefit)}</p>
    <ul class="ticks">${f.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  </div>
  <div class="reveal">${VISUALS[f.visual]()}</div>
</article>`).join('');

// ---------- pages ----------
export function home(cfg) {
  const body = `
<section class="hero"><div class="wrap hero-grid">
  <div>
    <p class="pill"><span class="dot" aria-hidden="true"></span>${esc(STAGE.pill)}</p>
    <h1>Catch carrier billing errors <em>before you pay.</em></h1>
    <p class="lead">${esc(cfg.name)} is building freight audit software for shippers and 3PLs. It reads carrier invoices, checks every charge against your contracted rates and shipping documents, and flags overcharges, duplicate bills and unauthorized fees for your team to review.</p>
    <div class="actions"><a class="btn btn-primary" href="/contact/">Request early access</a><a class="btn btn-secondary" href="/demo/">Explore the live demo</a></div>
    ${cfg.founders.length ? `<a class="hero-founder" href="/about/#team">${avatar(cfg.founders[0])}<span><small>Founded by</small><strong>${esc(cfg.founders[0].name)}</strong><em>${esc(cfg.founders[0].title)}</em></span></a>` : ''}
  </div>
  ${heroVisual()}
</div></section>

<section class="strip" aria-label="Who it is built for"><div class="wrap strip-inner">
  <span class="strip-label">Built for</span>
  <ul>${SEGMENTS.map((s) => `<li>${esc(s.name)}</li>`).join('')}<li>LTL &amp; truckload freight</li></ul>
</div></section>

<section><div class="wrap">
  <div class="highlights">
    <div class="highlight reveal"><span class="h-k">01 · COVERAGE</span><h3>Every line, not a sample</h3><p>Each charge on each invoice is checked against the agreement in force on the ship date.</p></div>
    <div class="highlight reveal"><span class="h-k">02 · EVIDENCE</span><h3>Flags you can defend</h3><p>Every discrepancy cites the contract clause and the BOL or POD field behind it.</p></div>
    <div class="highlight reveal"><span class="h-k">03 · CONTROL</span><h3>People approve</h3><p>Nothing is disputed or released for payment without a reviewer's decision.</p></div>
    <div class="highlight reveal"><span class="h-k">04 · FIT</span><h3>Before payment, not after</h3><p>Designed as the approval step in your AP flow, so errors are caught before money moves.</p></div>
  </div>
</div></section>

<section class="band" id="problem"><div class="wrap">
  <div class="problem-grid">
    <div>
      <p class="eyebrow">The problem</p>
      <h2>Freight invoices are paid faster than anyone can check them.</h2>
      <p class="lead">A single LTL invoice can carry a linehaul rate, a fuel surcharge tied to a weekly diesel index and several accessorials, each governed by a different clause of a different agreement.</p>
      <div class="problem-points">
        <div class="reveal"><h3>Manual checks don't scale</h3><p>Matching charges to rate sheets, BOLs and PODs takes minutes per invoice, so most teams spot-check and pay the rest as billed.</p></div>
        <div class="reveal"><h3>Errors are small and frequent</h3><p>A wrong surcharge percentage, an unrequested liftgate or a re-billed PRO is rarely large on its own, which is exactly why it goes unnoticed.</p></div>
        <div class="reveal"><h3>Recovery after payment is slow</h3><p>Once paid, disputes need evidence gathered from inboxes, TMS exports and paper PODs, and many are never filed.</p></div>
      </div>
    </div>
    ${statsBlock()}
  </div>
  ${contrastBlock(cfg)}
</div></section>

<section id="features"><div class="wrap">
  <div class="section-head"><p class="eyebrow">The platform</p><h2>Five capabilities, one audit trail.</h2>
  <p class="lead">Planned for release in two stages. The first release covers extraction, rate matching and flags; dispute drafts and the savings dashboard follow.</p></div>
  <div class="feature-list">${FEATURES.map((f, i) => `<a class="fl-item reveal" href="/product/#${f.id}"><span class="fl-n">0${i + 1}</span>${statusBadge(STATUS, f.status)}<h3>${esc(f.name)}</h3><p>${esc(f.what.split('. ')[0].replace(/\.$/, ''))}.</p></a>`).join('')}</div>
  <p style="margin-top:24px"><a class="arrow-link" href="/product/">See every feature in detail</a></p>
</div></section>

<section class="band" id="how"><div class="wrap">
  <div class="section-head"><p class="eyebrow">How it works</p><h2>From carrier PDF to approved payment.</h2></div>
  ${flowDiagram(STEPS)}
  <div class="steps">${STEPS.map((s) => `<div class="step reveal"><h3>${s.n}. ${esc(s.name)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div>
  <p style="margin-top:12px"><a class="arrow-link" href="/how-it-works/">Walk through each step</a></p>
</div></section>

<section id="who"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Who it's for</p><h2>For teams that pay freight invoices without a freight audit department.</h2></div>
  ${segmentCards()}
</div></section>

<section class="band"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Compared with today</p><h2>How the job is done now, and what changes.</h2></div>
  ${comparisonTable()}
</div></section>

<section class="dark" id="ai"><div class="wrap">${aiBlock()}</div></section>

<section id="safeguards"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Safeguards</p><h2>Built to be checked, not trusted blindly.</h2></div>
  ${guardsBlock()}
  <p style="margin-top:24px"><a class="arrow-link" href="/security/">Read how data and AI are handled</a></p>
</div></section>

<section class="dark"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Technology</p><h2>Planned architecture on AWS.</h2>
  <p class="lead">Our architecture uses Amazon Textract for document extraction, Amazon Bedrock for contract interpretation and dispute drafting, and serverless AWS services for processing and storage. These services are proposed; none is deployed yet.</p></div>
  ${awsCards()}
  <p style="margin-top:24px"><a class="arrow-link" href="/technology/">See the full architecture</a></p>
</div></section>

<section><div class="wrap">
  <div class="two-col">
    <div class="reveal"><p class="eyebrow">Pricing</p><h2>Simple monthly plans, priced by invoice volume.</h2>
    <p class="lead">Proposed pricing starts at $490 per month. Nothing is for sale yet; pilot partners agree terms with us directly.</p>
    <a class="arrow-link" href="/pricing/">See proposed plans</a></div>
    <div class="reveal"><p class="eyebrow">Questions</p>${faqBlock()}</div>
  </div>
</div></section>
${cfg.founders.length ? `<section class="dark leadership" id="leadership"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Leadership</p><h2>Meet the founder.</h2></div>
  ${founderBlock(cfg)}
</div></section>` : ''}
${ctaBand()}`;
  return { path: '/', html: page(cfg, { path: '/', body }) };
}

export function product(cfg) {
  const body = `${pageHero({ eyebrow: 'Platform', title: 'Freight invoice audit, line by line.', lead: `${esc(POSITIONING)}`, actions: '<a class="btn btn-primary" href="/contact/">Request early access</a><a class="btn btn-secondary" href="/demo/">Explore the live demo</a>' })}
<section style="padding-top:0"><div class="wrap">
  <div class="notice"><strong>Product status</strong><span>${esc(STAGE.short)} Each feature below is labeled with its planned release. Visuals are product concepts on fictional sample data.</span></div>
  ${featureRows()}
</div></section>
<section class="band"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Compared with today</p><h2>Capability by capability.</h2></div>
  ${comparisonTable()}
</div></section>
<section class="dark"><div class="wrap">${aiBlock()}</div></section>
${ctaBand()}`;
  return { path: '/product/', html: page(cfg, { path: '/product/', title: 'Platform', description: 'Invoice extraction, rate matching, anomaly flags, dispute drafts and a savings dashboard: the planned Frayvault freight audit platform, feature by feature.', body }) };
}

export function howItWorks(cfg) {
  const visual = { 1: null, 2: 'document', 3: 'table', 4: 'queue', 5: 'email' };
  const extra = {
    1: ['Inputs: carrier invoices (PDF, scanned, email), rate agreements and amendments, BOLs and PODs.', 'Contracts are converted into proposed rate rules that a person reviews and confirms before they are used.', 'Planned: TMS and ERP connections through an integration API.'],
    2: ['Header fields and every line item are captured with their location on the page.', 'Fields below the confidence threshold are held for a person.', 'Values that cannot be read are never inferred.'],
    3: ['Shipment match on PRO, BOL and ship date.', 'Agreement selected by carrier, lane and effective date.', 'Linehaul, fuel and accessorials recalculated; duplicates checked across prior invoices.'],
    4: ['Clean invoices are marked verified for payment release.', 'Each flag can be accepted, adjusted or dismissed with a reason.', 'Every decision is recorded with the reviewer and time.'],
    5: ['Accepted flags become dispute drafts citing the evidence.', 'Reviewers send from their own mailbox.', 'Credits and rejections are tracked by carrier and lane.'],
  };
  const body = `${pageHero({ eyebrow: 'How it works', title: 'Five steps from carrier invoice to approved payment.', lead: 'Frayvault is designed to sit between invoice receipt and payment release, so discrepancies are resolved before money moves.' })}
<section style="padding-top:0"><div class="wrap">
  ${flowDiagram(STEPS)}
  ${STEPS.map((s) => `<div class="step-detail" id="step-${s.n}">
    <div class="reveal"><div class="big-n">0${s.n}</div></div>
    <div class="reveal"><h2 style="font-size:1.7rem">${esc(s.name)}</h2><p class="lead" style="font-size:1.05rem">${esc(s.text)}</p><ul class="ticks">${extra[s.n].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="reveal">${visual[s.n] ? VISUALS[visual[s.n]]() : `<div class="viz"><div class="viz-bar"><span class="sample-tag">Demo · Sample data</span><span>Inputs</span></div><ul class="queue">
      <li><span class="chip chip-muted">Invoice</span><span class="q-t">DEMO-INV-1001.pdf<small>Northfield Freight Lines</small></span><strong style="color:var(--verify)">Received</strong></li>
      <li><span class="chip chip-muted">Contract</span><span class="q-t">DEMO-CTR-NFL-26.pdf<small>4 rules confirmed</small></span><strong style="color:var(--verify)">Active</strong></li>
      <li><span class="chip chip-muted">BOL</span><span class="q-t">DEMO-B101<small>Liftgate requested</small></span><strong style="color:var(--verify)">Linked</strong></li>
      <li><span class="chip chip-muted">POD</span><span class="q-t">DEMO-B101-POD.jpg<small>Signed 2026-10-30</small></span><strong style="color:var(--verify)">Linked</strong></li></ul></div>`}</div>
  </div>`).join('')}
</div></section>
${ctaBand('See the workflow on sample invoices.', 'The demo walks through extraction, matching, review and dispute drafting on fictional data, entirely in your browser.')}`;
  return { path: '/how-it-works/', html: page(cfg, { path: '/how-it-works/', title: 'How it works', description: 'How Frayvault is designed to audit freight invoices: connect documents, extract line items, match to contracts, review flags and dispute overcharges before payment.', body }) };
}

export function solutions(cfg) {
  const body = `${pageHero({ eyebrow: 'Solutions', title: 'One audit engine, four kinds of freight teams.', lead: 'Frayvault is aimed at organizations that pay or re-bill significant freight spend but do not run a dedicated freight audit operation.' })}
<section style="padding-top:0"><div class="wrap">
  ${SEGMENTS.map((s) => `<article class="seg-detail" id="${s.id}">
    <div class="reveal"><p class="eyebrow">For</p><h2>${esc(s.name)}</h2><p class="lead">${esc(s.who)}</p><a class="btn btn-secondary btn-sm" href="/contact/?plan=pilot">Discuss a pilot</a></div>
    <dl class="reveal"><dt>The problem</dt><dd>${esc(s.problem)}</dd><dt>How they would use it</dt><dd>${esc(s.use)}</dd><dt>The benefit</dt><dd>${esc(s.benefit)}</dd></dl>
  </article>`).join('')}
</div></section>
${ctaBand()}`;
  return { path: '/solutions/', html: page(cfg, { path: '/solutions/', title: 'Solutions', description: 'How mid-sized shippers, freight forwarders, 3PLs and logistics finance teams would use Frayvault to audit carrier invoices before payment.', body }) };
}

export function technology(cfg) {
  const node = (t, s, aws = false, cls = '') => `<div class="node${aws ? ' aws-node' : ''}${cls ? ' ' + cls : ''}"><strong>${t}</strong><span>${s}</span></div>`;
  const body = `${pageHero({ eyebrow: 'Technology', title: 'A serverless audit pipeline, planned on AWS.', lead: 'Our architecture uses Amazon Textract for document extraction, Amazon Bedrock for contract interpretation and dispute drafting, AWS Lambda and Amazon API Gateway for processing and integrations, Amazon S3 for document storage and Amazon DynamoDB for audit records.' })}
<section style="padding-top:0"><div class="wrap">
  <div class="notice"><strong>Status</strong><span>All AWS services on this page are proposed. None is deployed or tested in production yet. ${esc(cfg.name)} is not an AWS partner, and this page makes no claim of AWS approval, credits or service access.</span></div>
  <div class="section-head"><h2>Architecture</h2><p class="lead">Documents flow left to right. Dashed boxes are steps where a person decides.</p></div>
  <div class="arch reveal" aria-label="Planned architecture diagram">
    <div class="arch-col"><h3>1 · Intake</h3>${node('Upload & email intake', 'Invoices, contracts, BOLs, PODs')}${node('Amazon API Gateway', 'TMS / ERP integration API', true)}</div>
    <div class="arch-col"><h3>2 · Store & orchestrate</h3>${node('Amazon S3', 'Original documents, encrypted', true)}${node('AWS Lambda', 'Pipeline steps, event-driven', true)}</div>
    <div class="arch-col"><h3>3 · Understand & check</h3>${node('Amazon Textract', 'Tables, line items, key fields', true)}${node('Amazon Bedrock', 'Contract terms → proposed rules; dispute drafts', true)}${node('Rate rule engine', 'Deterministic recalculation on Lambda', true)}</div>
    <div class="arch-col"><h3>4 · Record & act</h3>${node('Amazon DynamoDB', 'Rules, audit results, action log', true)}${node('Reviewer', 'Confirms rules, approves, disputes', false, 'human')}${node('Carrier dispute', 'Sent by the reviewer', false, 'human')}</div>
  </div>
</div></section>

<section class="band"><div class="wrap">
  <div class="section-head"><h2>Data flow</h2></div>
  <ol class="side-list" style="max-width:820px">
    <li><strong>Intake</strong>Documents arrive by upload, forwarded email or the integration API (API Gateway) and are written to S3.</li>
    <li><strong>Extraction</strong>An S3 event triggers a Lambda function that calls Textract. Fields and line items are stored in DynamoDB with confidence scores and page coordinates.</li>
    <li><strong>Contract rules</strong>When a new agreement is uploaded, Bedrock proposes structured rate rules from the text. A person confirms or edits each rule before it is active.</li>
    <li><strong>Audit</strong>A Lambda rule engine matches the invoice to its shipment and active agreement and recalculates each charge. Differences become flags with evidence references.</li>
    <li><strong>Review & dispute</strong>Reviewers act on flags. For accepted flags, Bedrock drafts a dispute from the structured finding; the reviewer edits and sends it.</li>
  </ol>
</div></section>

<section><div class="wrap">
  <div class="section-head"><h2>Service by service</h2></div>
  <div class="table-scroll"><table class="status-table">
    <thead><tr><th scope="col">Service</th><th scope="col">Planned role</th><th scope="col">Status</th></tr></thead>
    <tbody>${AWS.map((a) => `<tr><th scope="row">${esc(a.name)}</th><td>${esc(a.role)}</td><td><span class="chip chip-review">Proposed · not yet deployed</span></td></tr>`).join('')}
    <tr><th scope="row">AWS KMS, AWS IAM, Amazon CloudWatch</th><td>Encryption keys, least-privilege access and monitoring for the services above.</td><td><span class="chip chip-muted">Under evaluation</span></td></tr></tbody>
  </table></div>
</div></section>

<section class="band"><div class="wrap two-col">
  <div class="reveal"><h2>Design choices</h2><ul class="ticks">
    <li>Serverless and event-driven, so cost follows invoice volume rather than idle servers.</li>
    <li>Deterministic rule engine for every dollar amount; generative AI only where text must be read or written.</li>
    <li>Per-customer data separation and encryption at rest and in transit.</li>
    <li>Every pipeline step writes to an append-only action log.</li></ul></div>
  <div class="reveal"><h2>What exists today</h2><p>This website and the <a href="/demo/">interactive demo</a>. The demo runs entirely in your browser on fictional sample data and does not call any AWS service or AI model. The contact form is the only part of the site that sends data to a server.</p></div>
</div></section>
${ctaBand()}`;
  return { path: '/technology/', html: page(cfg, { path: '/technology/', title: 'Technology', description: 'The planned Frayvault architecture: Amazon Textract, Amazon Bedrock, AWS Lambda, Amazon S3, Amazon DynamoDB and Amazon API Gateway for freight invoice audit. Proposed, not yet deployed.', body }) };
}

export function security(cfg) {
  const rows = [
    ['Public website and contact form', 'Live', 'chip-ok'],
    ['Interactive demo (in-browser, sample data only)', 'Live', 'chip-ok'],
    ['Invoice extraction, rate matching, anomaly flags', 'Planned · first release', 'chip-review'],
    ['Role-based access, audit trail, per-customer encryption', 'Planned · first release', 'chip-review'],
    ['Dispute drafts, savings dashboard, integration API', 'Planned · later release', 'chip-muted'],
    ['Single sign-on (SSO)', 'Planned · Enterprise', 'chip-muted'],
    ['SOC 2 / ISO 27001 certification', 'Not held', 'chip-muted'],
  ];
  const body = `${pageHero({ eyebrow: 'Security', title: 'Safeguards for financial documents and AI.', lead: 'Carrier invoices and rate agreements are commercially sensitive. These are the principles the product is being designed around, and an honest account of what exists today.' })}
<section style="padding-top:0"><div class="wrap">
  ${guardsBlock()}
</div></section>
<section class="band"><div class="wrap two-col">
  <div class="prose reveal">
    <h2 style="margin-top:0">Data handling (planned design)</h2>
    <ul><li>Documents stored encrypted at rest and transferred over TLS.</li>
    <li>Each customer's documents, rules and results kept logically separate.</li>
    <li>Customer documents are not used to train shared AI models.</li>
    <li>Customers can export and delete their data.</li>
    <li>Data retention periods agreed per customer.</li></ul>
    <h2>Access roles (planned)</h2>
    <ul><li><strong>Admin</strong> manages users, carriers and contracts.</li>
    <li><strong>Reviewer</strong> confirms rules, acts on flags and sends disputes.</li>
    <li><strong>Viewer</strong> sees results and reports, with no actions.</li>
    <li><strong>Client viewer</strong> (3PL accounts) sees only their own client's results.</li></ul>
  </div>
  <div class="prose reveal">
    <h2 style="margin-top:0">Audit trail (planned)</h2>
    <p>Every extraction, rule confirmation, flag decision, dispute and data export is logged with the user, time and before/after values. Logs are append-only.</p>
    <h2>How the AI is constrained</h2>
    <ul><li>It reads documents and proposes contract rules; a person confirms each rule.</li>
    <li>It never calculates the expected charge; the rule engine does.</li>
    <li>It never fills in missing or unreadable values; those invoices are held for review.</li>
    <li>It cannot approve payments or send disputes.</li>
    <li>Its explanations are generated from the calculated result and cite the evidence used.</li></ul>
  </div>
</div></section>
<section><div class="wrap">
  <div class="section-head"><h2>What is and isn't built yet</h2></div>
  <div class="table-scroll"><table class="status-table"><thead><tr><th scope="col">Item</th><th scope="col">Status</th></tr></thead>
  <tbody>${rows.map(([a, b, c]) => `<tr><td>${a}</td><td><span class="chip ${c}">${b}</span></td></tr>`).join('')}</tbody></table></div>
  <p class="caption-note">The demo stores your clicks (flag decisions, drafts) only in your browser's local storage, and you can reset it at any time. It does not send them anywhere.</p>
  <h2 style="margin-top:56px;font-size:1.5rem">Reporting a security issue</h2>
  <p>If you believe you have found a vulnerability in this website, please tell us through the <a href="/contact/">contact page</a>${cfg.email ? ` or at <a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>` : ''}. Please do not access data that is not yours or disrupt the service.</p>
</div></section>
${ctaBand()}`;
  return { path: '/security/', html: page(cfg, { path: '/security/', title: 'Security', description: 'How Frayvault is designed to handle freight invoices, contracts and AI: traceable flags, human approval, encrypted per-customer data, audit trail, and what is not built yet.', body }) };
}

export function pricing(cfg) {
  const body = `${pageHero({ eyebrow: 'Pricing', title: 'Proposed plans, priced by invoice volume.', lead: 'Flat monthly pricing so the audit never competes with the savings it finds. These prices are proposals and will be confirmed before launch.' })}
<section style="padding-top:0"><div class="wrap">
  <div class="notice"><strong>Proposed pricing</strong><span>${esc(cfg.name)} is not yet available for purchase. Prices and limits below are proposed and may change. Pilot partners agree terms with us directly.</span></div>
  <div class="plans">${PLANS.map((p) => `<article class="plan${p.featured ? ' featured' : ''} reveal">
    ${p.featured ? '<span class="ribbon">For multi-carrier teams</span>' : ''}
    <h3>${esc(p.name)}</h3>
    <p class="proposed">${p.id === 'pilot' ? 'Limited places' : 'Proposed'}</p>
    <p class="price">${esc(p.price)}<small> ${esc(p.unit)}</small></p>
    <p class="blurb">${esc(p.blurb)}</p>
    <ul class="ticks">${p.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <a class="btn ${p.featured ? 'btn-primary' : 'btn-secondary'}" href="/contact/?plan=${p.id}">${esc(p.cta)}</a>
  </article>`).join('')}</div>
</div></section>
<section class="band"><div class="wrap">
  <div class="section-head"><h2>Compare plans</h2></div>
  <div class="table-scroll"><table class="compare"><thead><tr><th scope="col">Feature</th>${PLANS.map((p) => `<th scope="col"${p.featured ? ' class="us"' : ''}>${esc(p.name)}</th>`).join('')}</tr></thead>
  <tbody>${PLAN_MATRIX.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c, i) => `<td${i === 2 ? ' class="us"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <p class="caption-note">Features marked "As released" become available to pilot partners as each release ships.</p>
</div></section>
<section><div class="wrap"><div class="section-head"><h2>Pricing questions</h2></div>${faqBlock()}</div></section>
${ctaBand()}`;
  return { path: '/pricing/', html: page(cfg, { path: '/pricing/', title: 'Pricing', description: 'Proposed Frayvault pricing for freight invoice audit: pilot partner terms, Starter, Growth and Enterprise plans. Not yet available for purchase.', body }) };
}

export function about(cfg) {
  const facts = [
    ['Founded', String(cfg.foundedYear)],
    ['Stage', 'Pre-launch · product in development'],
    ['Focus', 'Freight invoice audit'],
  ];
  if (cfg.legalName) facts.push(['Legal entity', cfg.legalName + (cfg.registrationCountry ? ` (${cfg.registrationCountry})` : '')]);
  if (cfg.address) facts.push(['Headquarters', cfg.address]);
  if (cfg.founders.length) facts.splice(1, 0, [cfg.founders[0].title, cfg.founders[0].name]);
  const team = cfg.founders.length ? `<section class="dark leadership" id="team"><div class="wrap">
    <div class="section-head"><p class="eyebrow">Team</p><h2>The people building ${esc(cfg.name)}.</h2></div>
    ${founderBlock(cfg, { link: false })}
  </div></section>` : '';
  const body = `${pageHero({ eyebrow: 'About', title: `Why we're building ${esc(cfg.name)}.`, lead: esc(POSITIONING) })}
<section style="padding-top:0"><div class="wrap">
  <dl class="facts">${facts.map(([k, v]) => `<div class="fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
</div></section>
<section style="padding-top:0"><div class="wrap two-col">
  <div class="prose reveal">
    <h2 style="margin-top:0">The story</h2>
    <p>Freight is one of the largest costs a shipper pays that is rarely checked line by line. Rate agreements are negotiated carefully, then invoices arrive as PDFs and scans that someone has to compare by hand against rate sheets, BOLs and PODs. Most teams can only spot-check.</p>
    <p>Large shippers solve this with outsourced audit firms or in-house audit teams. Mid-sized shippers, forwarders and 3PLs usually don't have either. ${esc(cfg.name)} was founded in ${cfg.foundedYear} to give them line-level audit before payment, using document AI to do the reading and explicit contract rules to do the checking.</p>
    <p>${esc(STAGE.short)} We are working toward a first release with a small group of pilot partners.</p>
  </div>
  <div class="prose reveal">
    <h2 style="margin-top:0">Mission</h2>
    <p class="lead" style="font-size:1.2rem;color:var(--ink)">Make sure every freight invoice is paid exactly as agreed.</p>
    <h2>How we work</h2>
    <ul><li><strong>Evidence over assertion.</strong> Every finding shows its source.</li>
    <li><strong>Honest about stage.</strong> We label what is built, planned and proposed.</li>
    <li><strong>People decide money.</strong> Software recommends; reviewers approve.</li>
    <li><strong>Built with users.</strong> Pilot partners shape what ships first.</li></ul>
  </div>
</div></section>
${team}
${ctaBand()}`;
  return { path: '/about/', html: page(cfg, { path: '/about/', title: 'About', description: `${cfg.name} was founded in ${cfg.foundedYear} to bring line-level freight invoice audit to mid-sized shippers, forwarders and 3PLs.`, body }) };
}

export function contact(cfg) {
  const opts = (arr) => arr.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('');
  const body = `${pageHero({ eyebrow: 'Contact', title: 'Request early access or apply to pilot.', lead: `Tell us about your freight invoices. ${esc(cfg.name)} is pre-launch, so we will reply personally to discuss whether a pilot is a good fit.` })}
<section style="padding-top:0"><div class="wrap contact-grid">
  <form class="form" id="lead-form" novalidate data-endpoint="${esc(cfg.formEndpoint)}">
    <div class="form-row">
      <div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" autocomplete="name" required maxlength="120"><span class="err" id="e-name"></span></div>
      <div class="field"><label for="f-email">Work email</label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="200"><span class="err" id="e-email"></span></div>
    </div>
    <div class="form-row">
      <div class="field"><label for="f-company">Company</label><input id="f-company" name="company" autocomplete="organization" required maxlength="160"><span class="err" id="e-company"></span></div>
      <div class="field"><label for="f-role">Role <span class="opt">(optional)</span></label><input id="f-role" name="role" autocomplete="organization-title" maxlength="120"></div>
    </div>
    <div class="form-row">
      <div class="field"><label for="f-type">Company type</label><select id="f-type" name="companyType" required><option value="">Select…</option>${opts([['shipper', 'Shipper'], ['forwarder', 'Freight forwarder'], ['3pl', '3PL'], ['other', 'Other']])}</select><span class="err" id="e-companyType"></span></div>
      <div class="field"><label for="f-volume">Freight invoices per month</label><select id="f-volume" name="volume" required><option value="">Select…</option>${opts([['<250', 'Under 250'], ['250-750', '250–750'], ['750-3000', '750–3,000'], ['3000+', 'More than 3,000'], ['unknown', 'Not sure']])}</select><span class="err" id="e-volume"></span></div>
    </div>
    <div class="field"><label for="f-plan">Interested in</label><select id="f-plan" name="plan">${opts([['pilot', 'Pilot partner program'], ['starter', 'Starter (proposed)'], ['growth', 'Growth (proposed)'], ['enterprise', 'Enterprise'], ['unsure', 'Not sure yet']])}</select></div>
    <div class="field"><label for="f-msg">What would you like to audit? <span class="opt">(optional)</span></label><textarea id="f-msg" name="message" maxlength="3000" placeholder="Modes, number of carriers, current process…"></textarea></div>
    <div class="hp" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
    <label class="check"><input type="checkbox" name="consent" id="f-consent" required><span>I agree that ${esc(cfg.name)} may use these details to reply to my request, as described in the <a href="/privacy/">Privacy Policy</a>.</span></label>
    <span class="err" id="e-consent"></span>
    <button class="btn btn-primary" type="submit">Send request</button>
    <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
  </form>
  <aside>
    <h2 style="font-size:1.4rem">What happens next</h2>
    <ol class="side-list">
      <li><strong>We read every request</strong>Someone from our team replies personally.</li>
      <li><strong>A short call</strong>We learn how your freight invoices are paid today and which carriers matter most.</li>
      <li><strong>Pilot scoping</strong>If it is a fit, we agree which contracts and invoices to start with.</li>
    </ol>
    ${cfg.email ? `<p style="margin-top:32px">Prefer email? <a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></p>` : ''}
    <p class="muted" style="margin-top:24px;font-size:.9rem">Please don't send invoices or contracts through this form. We will arrange a secure way to share documents if we start a pilot.</p>
  </aside>
</div></section>`;
  return { path: '/contact/', html: page(cfg, { path: '/contact/', title: 'Contact', description: `Request early access to ${cfg.name} or apply to become a pilot partner for freight invoice audit.`, body, scripts: '<script src="/assets/contact.js" defer></script>' }) };
}

export function privacy(cfg) {
  const who = cfg.legalName ? `${esc(cfg.legalName)} ("${esc(cfg.name)}", "we", "us")` : `${esc(cfg.name)} ("we", "us")`;
  const reach = cfg.email ? `email <a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a> or use our <a href="/contact/">contact page</a>` : 'use our <a href="/contact/">contact page</a>';
  const body = `<section><div class="wrap prose">
  <p class="eyebrow">Legal</p><h1>Privacy Policy</h1><p class="meta-line">Last updated: 30 November 2026</p>
  <p>This policy explains how ${who} handles personal information collected through this website${cfg.domain ? ` (www.${esc(cfg.domain)})` : ''}. ${esc(STAGE.short)} This policy therefore covers the website, the interactive demo and the contact form only.</p>
  <h2>Information we collect</h2>
  <ul><li><strong>Contact form.</strong> Your name, work email, company, role, company type, approximate invoice volume, plan of interest and message.</li>
  <li><strong>Server logs.</strong> Our hosting provider may record standard request data such as IP address, browser type and pages requested, for security and reliability.</li>
  <li><strong>Demo state.</strong> The demo saves your actions (for example dismissing a sample flag) in your browser's local storage. This data stays on your device and is not sent to us.</li></ul>
  <p>We do not use advertising cookies, analytics trackers or third-party marketing pixels on this website.</p>
  <h2>How we use it</h2>
  <ul><li>To reply to your request and discuss early access or a pilot.</li>
  <li>To keep the website secure and working.</li></ul>
  <p>We do not sell personal information, and we do not use it for automated decision-making.</p>
  <h2>Legal bases</h2>
  <p>Where data protection laws such as the GDPR apply, we process contact-form data based on your consent and our legitimate interest in responding to business enquiries, and server logs based on our legitimate interest in security.</p>
  <h2>Sharing</h2>
  <p>We share information only with service providers that host this website and deliver email for us, under terms that restrict their use of it, or where the law requires.</p>
  <h2>Retention</h2>
  <p>We keep contact-form submissions for up to 24 months after our last exchange, unless you ask us to delete them sooner. Server logs are kept for a limited period for security purposes.</p>
  <h2>Your rights</h2>
  <p>You can ask to access, correct or delete your information, or withdraw consent, at any time. To do so, ${reach}. Depending on where you live, you may also have the right to complain to a data protection authority.</p>
  <h2>Security</h2>
  <p>We use reasonable technical and organizational measures to protect the information we hold. No method of transmission over the internet is completely secure.</p>
  <h2>Children</h2>
  <p>This website is intended for business users and is not directed at children.</p>
  <h2>Changes</h2>
  <p>We will update this policy as the product launches and our processing changes, and will revise the date above when we do.</p>
  <h2>Contact</h2>
  <p>For privacy questions, ${reach}.</p>
</div></section>`;
  return { path: '/privacy/', html: page(cfg, { path: '/privacy/', title: 'Privacy Policy', description: `How ${cfg.name} handles personal information collected through its website, demo and contact form.`, body }) };
}

export function terms(cfg) {
  const who = cfg.legalName ? `${esc(cfg.legalName)} ("${esc(cfg.name)}", "we", "us")` : `${esc(cfg.name)} ("we", "us")`;
  const reach = cfg.email ? `<a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a> or our <a href="/contact/">contact page</a>` : 'our <a href="/contact/">contact page</a>';
  const body = `<section><div class="wrap prose">
  <p class="eyebrow">Legal</p><h1>Terms of Service</h1><p class="meta-line">Last updated: 30 November 2026</p>
  <p>These terms govern your use of the website and interactive demo operated by ${who}. By using the website you agree to them. Use of the ${esc(cfg.name)} product, when available, will be governed by a separate written agreement.</p>
  <h2>Product status</h2>
  <p>${esc(STAGE.short)} Descriptions of features, architecture and pricing on this website describe plans and may change. Proposed prices are not offers to sell.</p>
  <h2>The demo</h2>
  <p>The demo is a product demonstration that runs in your browser on fictional sample data. Carriers, invoices, contracts, amounts and AI responses in the demo are illustrative and scripted; they are not real customers, real results or live AI output. Do not rely on the demo for any financial decision.</p>
  <h2>Acceptable use</h2>
  <ul><li>Do not attempt to disrupt, overload or gain unauthorized access to the website or its infrastructure.</li>
  <li>Do not submit unlawful content or another person's information without permission through the contact form.</li>
  <li>Do not use automated means to submit forms.</li></ul>
  <h2>Intellectual property</h2>
  <p>The website, its design, text, graphics and the ${esc(cfg.name)} name and logo belong to us. You may view and share pages for your own evaluation of ${esc(cfg.name)}, but may not copy or reuse them otherwise without permission.</p>
  <h2>Third-party links</h2>
  <p>The website links to third-party sources, such as published industry statistics. We are not responsible for their content.</p>
  <h2>Disclaimer</h2>
  <p>The website and demo are provided "as is" without warranties of any kind, to the extent permitted by law.</p>
  <h2>Limitation of liability</h2>
  <p>To the extent permitted by law, we are not liable for indirect, incidental or consequential damages arising from your use of the website or demo.</p>
  <h2>Changes</h2>
  <p>We may update these terms and will revise the date above when we do.</p>
  <h2>Contact</h2>
  <p>Questions about these terms: ${reach}.</p>
</div></section>`;
  return { path: '/terms/', html: page(cfg, { path: '/terms/', title: 'Terms of Service', description: `Terms governing use of the ${cfg.name} website and interactive demo.`, body }) };
}

export function notFound(cfg) {
  const body = `<section class="nf"><div class="wrap narrow">
  <span class="stamp">UNMATCHED</span>
  <div class="code-big">404</div>
  <h1 style="font-size:2rem;margin-top:16px">This page doesn't match any record.</h1>
  <p class="lead" style="margin-inline:auto">The link may be out of date, or the address mistyped.</p>
  <div class="actions" style="justify-content:center"><a class="btn btn-primary" href="/">Go to the homepage</a><a class="btn btn-secondary" href="/demo/">Explore the live demo</a></div>
</div></section>`;
  return { path: '/404.html', file: '404.html', html: page(cfg, { path: '/404.html', title: 'Page not found', body, noindex: true }) };
}
