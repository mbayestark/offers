#!/usr/bin/env node
// Build ONE client's proposal page into dist/.
//   npm run build -- --client=cifod        (or: CLIENT=cifod npm run build)
// Only that client's config and assets are copied: a build never contains another client's files.
// No dependencies, so it runs on Cloudflare Pages' default build image.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage } from '../template/page.mjs';
// Template-section clients are rendered by template/page.mjs; "custom" clients bring their own markup (see CLAUDE.md).

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv.slice(2).find((a) => a.startsWith('--client='));
const client = (arg ? arg.split('=')[1] : process.env.CLIENT || '').trim();
const available = readdirSync(join(root, 'clients'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

if (!/^[a-z0-9-]+$/.test(client)) fail(`Missing or invalid client name. Usage: npm run build -- --client=<name>\nAvailable: ${available.join(', ')}`);
const clientDir = join(root, 'clients', client);
if (!existsSync(join(clientDir, 'config.json'))) fail(`No clients/${client}/config.json. Available: ${available.join(', ')}`);

const c = JSON.parse(readFileSync(join(clientDir, 'config.json'), 'utf8'));
// Two kinds of client: template sections ("sections") or a hand-made page ("custom": html, css, optional js).
const required = c.custom ? ['slug', 'lang', 'hostname', 'title', 'client', 'theme', 'custom'] : ['slug', 'lang', 'hostname', 'title', 'client', 'author', 'dates', 'theme', 'sections'];
for (const key of required) {
  if (c[key] === undefined) fail(`clients/${client}/config.json: missing "${key}"`);
}
if (c.slug !== client) fail(`clients/${client}/config.json: "slug" is "${c.slug}", expected "${client}"`);

const labelsPath = join(root, 'template', `labels.${c.lang}.json`);
if (!existsSync(labelsPath)) fail(`No template/labels.${c.lang}.json for language "${c.lang}"`);
const L = { ...JSON.parse(readFileSync(labelsPath, 'utf8')), ...(c.labels || {}) };

const out = join(root, 'dist');
let html;
let hasScript = false;
if (c.custom) {
  // Hand-made page: the client folder provides body markup, CSS and optional JS. The build adds the shared <head>
  // (noindex, CSP-compatible structure) and checks the rules below, so a custom page cannot drift from them.
  const read = (rel) => readFileSync(join(clientDir, rel), 'utf8');
  const body = read(c.custom.html);
  const css = read(c.custom.css);
  const js = c.custom.js ? read(c.custom.js) : '';
  const rules = [
    [/<script\b/i.test(body), `${c.custom.html}: no <script> in the markup; put code in "custom.js"`],
    [/<link\b|<html\b|<head\b|<body\b/i.test(body), `${c.custom.html}: body markup only (the build writes <head>)`],
    [/\s(src|srcset|poster)\s*=\s*["']?(https?:)?\/\//i.test(body), `${c.custom.html}: external images or media; put files in assets/`],
    [/@import|url\(\s*["']?(https?:)?\/\//i.test(css), `${c.custom.css}: external CSS or fonts; self-host them in assets/`],
    [/\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts)\b|https?:\/\//.test(js), `${c.custom.js}: the page must not contact any server`],
    [/\son[a-z]+\s*=/i.test(body), `${c.custom.html}: no inline event handlers (onclick=...); attach them in the JS`],
  ];
  for (const [bad, msg] of rules) if (bad) fail(msg);
  hasScript = !!js;
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  if (js) writeFileSync(join(out, 'app.js'), js);
  html = `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="${c.theme.brand}">
<title>${c.title.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch])}</title>
<link rel="canonical" href="https://${c.hostname}/">
<style>${css}</style>
${js ? '<script src="app.js" defer></script>' : ''}
</head>
<body>
<!--email_off-->
${body}
<!--/email_off-->
</body>
</html>
`;
} else {
  const css = readFileSync(join(root, 'template', 'style.css'), 'utf8')
    .replace('--brand: #0f5c3a', `--brand: ${c.theme.brand}`)
    .replace('--brand-dark: #0a3f28', `--brand-dark: ${c.theme.brandDark}`)
    .replace('--tint: #e4f1ea', `--tint: ${c.theme.tint}`)
    .replace('--accent: #e0a23a', `--accent: ${c.theme.accent || '#e0a23a'}`)
    .replace('--alt: #f4f6f2', `--alt: ${c.theme.alt || '#f4f6f2'}`);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  html = renderPage(c, L).html(css);
  // Tabbed pages also get the whole proposal on one page, served by Pages at /complete.
  if (c.tabs?.length) writeFileSync(join(out, 'complete.html'), renderPage(c, L, { full: true }).html(css));
  cpSync(join(root, 'template', 'fonts'), join(out, 'fonts'), { recursive: true });
}
writeFileSync(join(out, 'index.html'), html);
// Shared author signature (MND), copied from the portfolio's public/brand/ so the page loads nothing from another host.
cpSync(join(root, 'template', 'brand'), join(out, 'brand'), { recursive: true });
if (existsSync(join(clientDir, 'assets'))) cpSync(join(clientDir, 'assets'), join(out, 'assets'), { recursive: true, filter: (p) => !p.endsWith('.gitkeep') });
writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
// Read by functions/_middleware.js to label the password page. Served only through the gate.
writeFileSync(join(out, 'gate.json'), JSON.stringify({ name: c.client.name, lang: c.lang, title: L.gateTitle, text: L.gateText, label: L.gateLabel, button: L.gateButton, error: L.gateError, brand: c.theme.brand, brandDark: c.theme.brandDark }));
writeFileSync(join(out, '_headers'), `/*
  X-Robots-Tag: noindex, nofollow
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'none'; img-src 'self' data:; font-src 'self';${hasScript ? " script-src 'self';" : ''} style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
`);

// Safety checks on the output.
for (const f of readdirSync(out).filter((x) => x.endsWith('.html'))) {
  if (!readFileSync(join(out, f), 'utf8').includes('<meta name="robots" content="noindex, nofollow">')) fail(`Built page ${f} is missing the noindex meta tag`);
}
for (const other of available.filter((x) => x !== client)) {
  if (existsSync(join(out, other))) fail(`Output contains a folder named after another client: ${other}`);
}
console.log(`Built "${client}" → dist/  (${c.hostname})`);

function fail(msg) { console.error(`Error: ${msg}`); process.exit(1); }
