import { page, esc } from './layout.mjs';
import { DEMO } from './demo-data.mjs';

const VIEWS = [
  ['inbox', '/demo/', 'Invoices'],
  ['contracts', '/demo/contracts/', 'Rate rules'],
  ['disputes', '/demo/disputes/', 'Disputes'],
  ['savings', '/demo/savings/', 'Savings'],
];

function shell(cfg, { path, view, id = '', title, description }) {
  const side = VIEWS.map(([v, href, label]) => `<a href="${href}"${(v === view || (view === 'invoice' && v === 'inbox')) ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const body = `<div class="demo-banner" role="note"><div class="wrap demo-banner-inner">
  <span class="sample-tag">Demo · Sample data</span>
  <span>Product demonstration on fictional data. Not the launched product, not real customers, not live AI output.</span>
  <button type="button" class="demo-reset" data-reset>Reset demo</button>
</div></div>
<div class="wrap demo-layout">
  <nav class="demo-side" aria-label="Demo sections">
    <p class="demo-org"><span>Workspace</span>${esc(DEMO.shipper)}</p>
    ${side}
    <p class="demo-side-note">Period: ${esc(DEMO.period)}</p>
  </nav>
  <div class="demo-main" id="demo-app" data-view="${view}" data-id="${esc(id)}" aria-live="polite">
    <noscript><p>The interactive demo needs JavaScript. You can still read about the product on the <a href="/product/">Product page</a>.</p></noscript>
  </div>
</div>
<script type="application/json" id="demo-data">${JSON.stringify(DEMO).replace(/</g, '\\u003c')}</script>`;
  return page(cfg, {
    path, title, description, body, bodyClass: 'is-demo',
    extraHead: '<link rel="stylesheet" href="/assets/demo.css">',
    scripts: '<script src="/assets/demo.js" defer></script>',
  });
}

export function demoPages(cfg) {
  const d = 'Interactive Frayvault product demo on fictional sample data: audit sample freight invoices, review flags, ask questions and draft carrier disputes in your browser.';
  const out = [
    { path: '/demo/', html: shell(cfg, { path: '/demo/', view: 'inbox', title: 'Live demo', description: d }) },
    { path: '/demo/invoices/', html: shell(cfg, { path: '/demo/invoices/', view: 'inbox', title: 'Demo · Invoices', description: d }) },
    { path: '/demo/contracts/', html:shell(cfg, { path: '/demo/contracts/', view: 'contracts', title: 'Demo · Rate rules', description: d }) },
    { path: '/demo/disputes/', html: shell(cfg, { path: '/demo/disputes/', view: 'disputes', title: 'Demo · Disputes', description: d }) },
    { path: '/demo/savings/', html: shell(cfg, { path: '/demo/savings/', view: 'savings', title: 'Demo · Savings', description: d }) },
  ];
  for (const inv of DEMO.invoices) {
    const p = `/demo/invoices/${inv.id}/`;
    out.push({ path: p, html: shell(cfg, { path: p, view: 'invoice', id: inv.id, title: `Demo · ${inv.id}`, description: `Sample invoice ${inv.id} in the Frayvault product demo. Fictional data.` }) });
  }
  return out;
}
