// Static site build: node build.mjs  ->  dist/
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as P from './src/pages.mjs';
import { demoPages } from './src/demo-pages.mjs';
import { MARK } from './src/layout.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const cfg = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
cfg.founders = (cfg.founders || []).filter((f) => f && f.name);

// Validate inputs. Missing facts are omitted from the site, never invented.
const warnings = [];
if (!cfg.domain) warnings.push('domain is empty: canonical URLs, og:url, sitemap.xml and the Organization url are omitted.');
if (!cfg.email) warnings.push('email is empty: no public contact email is shown.');
if (cfg.email && cfg.domain && !cfg.email.toLowerCase().endsWith('@' + cfg.domain.toLowerCase())) warnings.push(`email ${cfg.email} is not on domain ${cfg.domain}. AWS Activate reviewers check that these match.`);
if (!cfg.founders.length) warnings.push('founders is empty: the Team section and "Team" nav link are omitted.');
if (!cfg.legalName) warnings.push('legalName is empty: legal pages refer to the company by its trading name.');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, 'assets'), join(dist, 'assets'), { recursive: true });

const svgMark = MARK(32).replace('class="mark" ', 'xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true" focusable="false"', '').replace('var(--vault, #123B36)', '#123B36');
writeFileSync(join(dist, 'assets/favicon.svg'), svgMark);
writeFileSync(join(dist, 'assets/logo.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="168" height="32" viewBox="0 0 168 32">
<g>${svgMark.replace(/<\/?svg[^>]*>/g, '')}</g>
<text x="42" y="23" font-family="Segoe UI, -apple-system, Helvetica, Arial, sans-serif" font-size="21" font-weight="700" letter-spacing="-0.8" fill="#121820">${cfg.name.toLowerCase()}</text></svg>`);

const pages = [P.home, P.product, P.howItWorks, P.solutions, P.technology, P.security, P.pricing, P.about, P.contact, P.privacy, P.terms, P.notFound].map((fn) => fn(cfg)).concat(demoPages(cfg));

for (const p of pages) {
  const file = p.file || join(p.path.replace(/^\//, ''), 'index.html');
  const out = join(dist, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, p.html);
}

if (cfg.domain) {
  const base = `https://www.${cfg.domain}`;
  const urls = pages.filter((p) => !p.file && p.path !== '/demo/invoices/').map((p) => `  <url><loc>${base}${p.path}</loc></url>`).join('\n');
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
} else {
  writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n');
}

console.log(`Built ${pages.length} pages into dist/`);
if (warnings.length) console.log('\nOpen items (from site.config.json):\n- ' + warnings.join('\n- '));
