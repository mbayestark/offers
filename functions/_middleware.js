// Optional password gate for a client's proposal page (Cloudflare Pages Function, runs before every request).
// Per Pages project:
//   OFFER_PASSWORD (encrypted variable) set  → visitors must enter it; a signed cookie keeps them in for 30 days.
//   GATE=off and no OFFER_PASSWORD           → no gate (use this when the hostname is behind Cloudflare Access).
//   neither                                  → nobody gets in (fail closed), so a forgotten setting never exposes a page.
// The password is never in the repo. Changing it logs everyone out. The page's wording comes from dist/gate.json.

const COOKIE = 'offer_auth';
const MAX_AGE = 60 * 60 * 24 * 30;
const LOGIN_PATH = '/__acces';

async function hmac(secret, message) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function sameLength(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function readCookie(request, name) {
  const header = request.headers.get('Cookie') || '';
  for (const part of header.split(/;\s*/)) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i) === name) return part.slice(i + 1);
  }
  return null;
}

const SECURITY_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};

function loginPage(error, g) {
  return `<!doctype html>
<html lang="${g.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${g.title}</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 16px; background: #f6f7f4; color: #1b2a22;
         font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; font-size: 16px; }
  main { width: 100%; max-width: 380px; background: #fff; border: 1px solid #dfe5e0; border-radius: 12px; padding: 28px 24px; }
  .mark { font-weight: 700; font-size: 20px; color: ${g.brand}; letter-spacing: .5px; }
  h1 { font-size: 20px; margin: 16px 0 6px; }
  p { margin: 0 0 20px; color: #5b6b62; }
  label { display: block; font-size: 14px; font-weight: 500; color: #5b6b62; margin-bottom: 6px; }
  input { width: 100%; min-height: 48px; padding: 0 12px; border: 1px solid #b9c4bd; border-radius: 8px; font: inherit; }
  input[aria-invalid="true"] { border-color: #8c1717; }
  .error { color: #8c1717; font-size: 14px; font-weight: 500; margin-top: 8px; }
  button { margin-top: 16px; width: 100%; min-height: 52px; border: 0; border-radius: 8px; background: ${g.brand}; color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
  button:hover { background: ${g.brandDark}; }
  :focus-visible { outline: 3px solid #2f8f5f; outline-offset: 2px; }
</style>
</head>
<body>
<main>
  <div class="mark">${g.name}</div>
  <h1>${g.title}</h1>
  <p>${g.text}</p>
  <form method="post" action="${LOGIN_PATH}">
    <label for="password">${g.label}</label>
    <input id="password" name="password" type="password" autocomplete="current-password" required autofocus${error ? ' aria-invalid="true" aria-describedby="err"' : ''}>
    ${error ? `<div id="err" class="error" role="alert">${g.error}</div>` : ''}
    <button type="submit">${g.button}</button>
  </form>
</main>
</body>
</html>`;
}

const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const DEFAULT_GATE = { name: '', lang: 'fr', title: 'Document protégé', text: 'Saisissez le mot de passe qui vous a été communiqué.', label: 'Mot de passe', button: 'Accéder', error: 'Mot de passe incorrect.', brand: '#0f5c3a', brandDark: '#0a3f28' };

async function gateText(env, url) {
  try {
    const res = await env.ASSETS.fetch(new URL('/gate.json', url));
    if (res.ok) {
      const raw = { ...DEFAULT_GATE, ...(await res.json()) };
      return Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, escHtml(v)]));
    }
  } catch {}
  return DEFAULT_GATE;
}

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (url.pathname === '/robots.txt') return next();

  const password = env.OFFER_PASSWORD;
  if (!password && env.GATE === 'off') return next();
  const g = await gateText(env, url);
  if (!password) return new Response(loginPage(false, g), { status: 503, headers: SECURITY_HEADERS });
  const expected = await hmac(password, 'offer-access-v1');

  if (url.pathname === LOGIN_PATH) {
    if (request.method !== 'POST') return Response.redirect(new URL('/', url).toString(), 303);
    const form = await request.formData();
    const given = String(form.get('password') || '');
    // Compare HMACs so the comparison does not leak the password length or content through timing.
    if (sameLength(await hmac(password, given), await hmac(password, password))) {
      return new Response(null, {
        status: 303,
        headers: {
          Location: '/',
          'Cache-Control': 'no-store',
          'Set-Cookie': `${COOKIE}=${expected}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
        },
      });
    }
    return new Response(loginPage(true, g), { status: 401, headers: SECURITY_HEADERS });
  }

  const cookie = readCookie(request, COOKIE);
  if (cookie && sameLength(cookie, expected)) {
    const res = await next();
    const out = new Response(res.body, res);
    out.headers.set('Cache-Control', 'private, no-store');
    return out;
  }
  return new Response(loginPage(false, g), { status: 401, headers: SECURITY_HEADERS });
}
