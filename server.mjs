// Local preview server: node server.mjs  ->  http://localhost:4173
// Serves dist/ with clean URLs and a real 404, and handles POST /api/contact by appending to .data/leads.jsonl.
import { createServer } from 'node:http';
import { readFile, stat, mkdir, appendFile } from 'node:fs/promises';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateLead } from './aws/contact-form/validate.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const PORT = Number(process.env.PORT) || 4173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const hits = new Map();

async function exists(p) { try { return (await stat(p)).isFile(); } catch { return false; } }

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/contact') {
    if (req.method !== 'POST') { res.writeHead(405).end(); return; }
    const ip = req.socket.remoteAddress; const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000); recent.push(now); hits.set(ip, recent);
    if (recent.length > 5) { res.writeHead(429, { 'Content-Type': 'application/json' }).end('{"ok":false,"error":"Too many requests"}'); return; }
    let raw = ''; for await (const c of req) { raw += c; if (raw.length > 20_000) break; }
    let body; try { body = JSON.parse(raw); } catch { body = null; }
    const v = validateLead(body);
    if (v.spam) { res.writeHead(200, { 'Content-Type': 'application/json' }).end('{"ok":true}'); return; }
    if (!v.ok) { res.writeHead(400, { 'Content-Type': 'application/json' }).end(JSON.stringify(v)); return; }
    await mkdir(join(root, '.data'), { recursive: true });
    await appendFile(join(root, '.data', 'leads.jsonl'), JSON.stringify(v.lead) + '\n');
    res.writeHead(200, { 'Content-Type': 'application/json' }).end('{"ok":true}');
    return;
  }
  let path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(dist, path);
  if (!file.startsWith(dist)) { res.writeHead(400).end(); return; }
  if (path.endsWith('/') || path.endsWith('\\')) file = join(file, 'index.html');
  else if (!extname(path)) {
    if (await exists(join(file, 'index.html'))) { res.writeHead(301, { Location: url.pathname + '/' + url.search }).end(); return; }
  }
  if (await exists(file)) {
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } else {
    res.writeHead(404, { 'Content-Type': TYPES['.html'] });
    res.end(await readFile(join(dist, '404.html')));
  }
}).listen(PORT, () => console.log(`Frayvault preview on http://localhost:${PORT}`));
