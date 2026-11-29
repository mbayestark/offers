# CLAUDE.md — offers (client proposal pages)

## What this repo is
Static proposal ("offer") pages for Mbaye Diouf's prospective clients, one per client, each deployed as its own
Cloudflare Pages project at `<client>.offers.mbayediouf.com`. It is NOT where client applications live: a real app
(login, database, real data) gets its own repository and hosting.

## Hard rules
1. **One client per build.** `npm run build -- --client=<name>` outputs only that client's page and assets into `dist/`.
   Never make one deployment contain or link to another client's files.
2. **No real data, no secrets.** Screenshots and examples use fictional data only. No real names, phone numbers,
   student or citizen records, API keys or passwords in the repo. Passwords live in Cloudflare Pages encrypted variables.
3. **Static output only.** HTML/CSS/fonts/images. The only server code is `functions/_middleware.js` (optional password gate).
4. **No indexing.** Every page keeps `<meta name="robots" content="noindex, nofollow">`; `robots.txt` disallows all;
   `_headers` sends `X-Robots-Tag: noindex, nofollow`. `scripts/build.mjs` fails if the meta tag is missing.
5. **Client text lives in `clients/<name>/config.json`**, never in `template/`. Generic UI words live in
   `template/labels.<lang>.json` and can be overridden per client with `"labels"` in the config.
6. **French by default** (`"lang": "fr"`). Amounts like `10 000 FCFA`, dates like `28 nov.`.
7. **Do not invent commercial terms.** Fees, budget, deadlines, terms: write "À définir ensemble" unless the owner gave them.
8. **No external requests from the page** (no Google Fonts, CDNs, analytics). Fonts are self-hosted in `template/fonts/`.
   The CSP in `_headers` enforces this; extend it only if the owner asks.
9. **Accessibility:** real labels, buttons are links or `<button>`, contrast ≥ 4.5:1, status never by color alone.

## Layout
- `template/page.mjs` section renderers: `hero`, `cards`, `gallery`, `timeline`, `list`, `facts`, `steps`, `contact`.
  Card icons: see `ICONS` in the same file.
- `template/style.css` shared styles; colors come from the client's `theme`.
- `template/starter/` what `npm run new-client -- <name>` copies.
- `clients/<name>/config.json` + `clients/<name>/assets/`.
- `functions/_middleware.js` gate, controlled per Pages project by `OFFER_PASSWORD` or `GATE=off` (see DEPLOY.md).

## Workflow
New client: follow NEW-CLIENT.md. Before pushing: build the client, open `dist/index.html`, check desktop and phone width.
Deployment and Cloudflare settings: DEPLOY.md. Say what was tested and what was not.
