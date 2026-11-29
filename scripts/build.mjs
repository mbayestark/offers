#!/usr/bin/env node
// Build ONE client's proposal page into dist/.
//   npm run build -- --client=cifod        (or: CLIENT=cifod npm run build)
// Only that client's config and assets are copied: a build never contains another client's files.
// No dependencies, so it runs on Cloudflare Pages' default build image.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage } from '../template/page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv.slice(2).find((a) => a.startsWith('--client='));
const client = (arg ? arg.split('=')[1] : process.env.CLIENT || '').trim();
const available = readdirSync(join(root, 'clients'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

if (!/^[a-z0-9-]+$/.test(client)) fail(`Missing or invalid client name. Usage: npm run build -- --client=<name>\nAvailable: ${available.join(', ')}`);
const clientDir = join(root, 'clients', client);
if (!existsSync(join(clientDir, 'config.json'))) fail(`No clients/${client}/config.json. Available: ${available.join(', ')}`);

const c = JSON.parse(readFileSync(join(clientDir, 'config.json'), 'utf8'));
for (const key of ['slug', 'lang', 'hostname', 'title', 'client', 'author', 'dates', 'theme', 'sections']) {
  if (c[key] === undefined) fail(`clients/${client}/config.json: missing "${key}"`);
}
if (c.slug !== client) fail(`clients/${client}/config.json: "slug" is "${c.slug}", expected "${client}"`);

const labelsPath = join(root, 'template', `labels.${c.lang}.json`);
if (!existsSync(labelsPath)) fail(`No template/labels.${c.lang}.json for language "${c.lang}"`);
const L = { ...JSON.parse(readFileSync(labelsPath, 'utf8')), ...(c.labels || {}) };

const css = readFileSync(join(root, 'template', 'style.css'), 'utf8')
  .replace('--brand: #0f5c3a', `--brand: ${c.theme.brand}`)
  .replace('--brand-dark: #0a3f28', `--brand-dark: ${c.theme.brandDark}`)
  .replace('--tint: #e4f1ea', `--tint: ${c.theme.tint}`);

const page = renderPage(c, L);
const out = join(root, 'dist');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), page.html(css));
cpSync(join(root, 'template', 'fonts'), join(out, 'fonts'), { recursive: true });
if (existsSync(join(clientDir, 'assets'))) cpSync(join(clientDir, 'assets'), join(out, 'assets'), { recursive: true, filter: (p) => !p.endsWith('.gitkeep') });
writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
// Read by functions/_middleware.js to label the password page. Served only through the gate.
writeFileSync(join(out, 'gate.json'), JSON.stringify({ name: c.client.name, lang: c.lang, title: L.gateTitle, text: L.gateText, label: L.gateLabel, button: L.gateButton, error: L.gateError, brand: c.theme.brand, brandDark: c.theme.brandDark }));
writeFileSync(join(out, '_headers'), `/*
  X-Robots-Tag: noindex, nofollow
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'none'; img-src 'self'; font-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
`);

// Safety checks on the output.
const html = readFileSync(join(out, 'index.html'), 'utf8');
if (!html.includes('<meta name="robots" content="noindex, nofollow">')) fail('Built page is missing the noindex meta tag');
for (const other of available.filter((x) => x !== client)) {
  if (existsSync(join(out, other))) fail(`Output contains a folder named after another client: ${other}`);
}
console.log(`Built "${client}" → dist/  (${c.hostname})`);

function fail(msg) { console.error(`Error: ${msg}`); process.exit(1); }
