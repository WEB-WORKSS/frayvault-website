import { STAGE, META_DESCRIPTION, POSITIONING } from './content.mjs';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const money = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const MARK = (size = 30) => `<svg class="mark" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <rect width="32" height="32" rx="8" fill="var(--vault, #123B36)"/>
  <path d="M8.5 9.5h15M8.5 14.5h15M8.5 19.5h6" stroke="#F5F2EA" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M17 21.6l2.7 2.7 4.8-5.3" stroke="#E8A13A" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const LOGO = (cfg) => `<a class="logo" href="/" aria-label="${esc(cfg.name)} home">${MARK()}<span class="wordmark">${esc(cfg.name.toLowerCase())}</span></a>`;

export function navItems(cfg) {
  const items = [
    ['/product/', 'Product'],
    ['/how-it-works/', 'How it works'],
    ['/solutions/', 'Solutions'],
    ['/technology/', 'Technology'],
    ['/security/', 'Security'],
    ['/pricing/', 'Pricing'],
  ];
  items.push(cfg.founders.length ? ['/about/#team', 'Team'] : ['/about/', 'About']);
  return items;
}

function header(cfg, path) {
  const links = navItems(cfg).map(([href, label]) => {
    const current = path === href.split('#')[0] ? ' aria-current="page"' : '';
    return `<li><a href="${href}"${current}>${label}</a></li>`;
  }).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="wrap header-inner">
    ${LOGO(cfg)}
    <nav class="nav" aria-label="Primary">
      <ul class="nav-links" id="nav-links">${links}
        <li class="nav-mobile-only"><a href="/demo/">Live demo</a></li>
        <li class="nav-mobile-only"><a class="btn btn-primary" href="/contact/">Request early access</a></li>
      </ul>
    </nav>
    <div class="header-cta">
      <a class="demo-link" href="/demo/"><span class="dot" aria-hidden="true"></span>Live demo</a>
      <a class="btn btn-primary btn-sm" href="/contact/">Request early access</a>
    </div>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu" data-nav-toggle>
      <span></span><span></span>
    </button>
  </div>
</header>`;
}

function footer(cfg) {
  const year = 2026;
  const email = cfg.email ? `<p><a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></p>` : '';
  const addr = cfg.address ? `<p>${esc(cfg.address)}</p>` : '';
  const legal = cfg.legalName ? `${esc(cfg.legalName)}${cfg.registrationCountry ? ', registered in ' + esc(cfg.registrationCountry) : ''}. ` : '';
  const li = cfg.linkedinCompanyUrl ? `<li><a href="${esc(cfg.linkedinCompanyUrl)}" rel="noopener">LinkedIn</a></li>` : '';
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      ${LOGO(cfg)}
      <p class="footer-tag">${esc(cfg.tagline)}</p>
      ${cfg.founders.length ? `<p class="footer-founder">${cfg.founders.map((f) => `<span>${esc(f.title)}</span> <a href="/about/#team"><strong>${esc(f.name)}</strong></a>`).join('<br>')}</p>` : ''}
      <p class="footer-stage">${esc(STAGE.short)}</p>
      ${email}${addr}
    </div>
    <div><h2 class="footer-h">Product</h2><ul>
      <li><a href="/product/">Platform</a></li><li><a href="/how-it-works/">How it works</a></li>
      <li><a href="/demo/">Live demo</a></li><li><a href="/pricing/">Pricing</a></li></ul></div>
    <div><h2 class="footer-h">Solutions</h2><ul>
      <li><a href="/solutions/#shippers">Shippers</a></li><li><a href="/solutions/#forwarders">Freight forwarders</a></li>
      <li><a href="/solutions/#3pls">3PLs</a></li><li><a href="/solutions/#finance">Finance &amp; AP</a></li></ul></div>
    <div><h2 class="footer-h">Company</h2><ul>
      <li><a href="/about/">About</a></li><li><a href="/technology/">Technology</a></li>
      <li><a href="/security/">Security</a></li><li><a href="/contact/">Contact</a></li>${li}</ul></div>
    <div><h2 class="footer-h">Legal</h2><ul>
      <li><a href="/privacy/">Privacy Policy</a></li><li><a href="/terms/">Terms of Service</a></li></ul></div>
  </div>
  <div class="wrap footer-base">
    <p>${legal}© ${year} ${esc(cfg.name)}. All rights reserved.</p>
    <p>Industry figures on this site describe the freight market, not ${esc(cfg.name)} results.</p>
  </div>
</footer>`;
}

export function jsonLd(cfg) {
  const url = cfg.domain ? `https://www.${cfg.domain}` : undefined;
  const org = {
    '@type': 'Organization',
    name: cfg.name,
    ...(cfg.legalName ? { legalName: cfg.legalName } : {}),
    ...(url ? { url, logo: `${url}/assets/logo.svg`, '@id': `${url}/#organization` } : {}),
    description: POSITIONING,
    slogan: cfg.tagline,
    foundingDate: String(cfg.foundedYear),
    ...(cfg.email ? { email: cfg.email } : {}),
    ...(cfg.address ? { address: cfg.address } : {}),
    ...(cfg.linkedinCompanyUrl ? { sameAs: [cfg.linkedinCompanyUrl] } : {}),
    ...(cfg.founders.length ? { founder: cfg.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
  };
  const graph = [org];
  if (url) graph.push({ '@type': 'WebSite', name: cfg.name, url, publisher: { '@id': `${url}/#organization` } });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

export function page(cfg, { path, title, description = META_DESCRIPTION, body, bodyClass = '', noindex = false, extraHead = '', scripts = '' }) {
  const fullTitle = path === '/' ? `${cfg.name} · Freight invoice audit for shippers and 3PLs` : `${title} · ${cfg.name}`;
  const canonical = cfg.domain ? `https://www.${cfg.domain}${path}` : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(cfg.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
${canonical ? `<meta property="og:url" content="${canonical}">` : ''}
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#123B36">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/site.css">
${extraHead}
<script type="application/ld+json">${jsonLd(cfg)}</script>
</head>
<body class="${bodyClass}">
${header(cfg, path)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(cfg)}
<script src="/assets/site.js" defer></script>
${scripts}
</body>
</html>`;
}

// ---------- Reusable section helpers ----------
export const statusBadge = (STATUS, key) => `<span class="status ${STATUS[key].cls}">${STATUS[key].label}</span>`;
export const sampleTag = (t = 'Demo · Sample data') => `<span class="sample-tag">${t}</span>`;

export function pageHero({ eyebrow, title, lead, actions = '' }) {
  return `<section class="page-hero"><div class="wrap narrow">
  <p class="eyebrow">${eyebrow}</p>
  <h1>${title}</h1>
  <p class="lead">${lead}</p>
  ${actions ? `<div class="actions">${actions}</div>` : ''}
</div></section>`;
}

export function ctaBand(title = 'Help shape freight audit that finance teams trust.', text = 'We are looking for a small group of shippers, forwarders and 3PLs to pilot Frayvault on their own invoices and contracts.') {
  return `<section class="cta-band"><div class="wrap cta-inner reveal">
  <div><h2>${title}</h2><p>${text}</p></div>
  <div class="actions"><a class="btn btn-gold" href="/contact/?plan=pilot">Apply to pilot</a><a class="btn btn-ghost-light" href="/demo/">Explore the live demo</a></div>
</div></section>`;
}
