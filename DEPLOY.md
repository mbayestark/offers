# Deploying a client page to Cloudflare Pages

One Pages project per client, all connected to this repository. Replace `<name>` below.

## 1. Pages project (once per client)
Dashboard → Workers & Pages → Create → Pages → Connect to Git → `mbayestark/offers`.

| Setting | Value |
|---|---|
| Project name | `<name>-offers` (gives `<name>-offers.pages.dev`) |
| Production branch | `main` |
| Framework preset | None |
| Build command | `npm run build -- --client=$CLIENT` |
| Build output directory | `dist` |
| Root directory | *(empty)* |
| Variables | `CLIENT` = `<name>` (plain text), plus one protection setting from step 4 |

Settings → Builds → Build watch paths → include `clients/<name>/*`, `template/*`, `scripts/*`, `functions/*`, `package.json`,
so editing one client does not redeploy the others.

## 2. Custom domain
Project → Custom domains → Set up a custom domain → `<name>.offers.mbayediouf.com`.
From the dashboard, Cloudflare creates `CNAME <name>.offers → <name>-offers.pages.dev` (proxied).
(Through the API the domain is added but the CNAME is not: create it yourself, or the domain stays "CNAME record not set".)
If it still says "CNAME record not set" several minutes after the record exists, remove the custom domain and add it
again: that restarts the check (Soleya, 17 Dec 2026). Adding a variable in the dashboard can drop `CLIENT`: check it is
still there before redeploying.

## 3. Certificate check
The zone's free Universal certificate covers `mbayediouf.com` and `*.mbayediouf.com` only, so two-level names like
`<name>.offers.mbayediouf.com` are not covered by it. Pages custom domains get their own certificate:
for CIFOD (29 Nov 2026) the domain became **active** with certificate authority **Google** within ~3 minutes.
After adding a domain, wait for **Active** and check the padlock in a browser.
If it stays on an SSL error: use `<name>-offers.mbayediouf.com` instead (one level, covered by the free certificate),
and change `hostname` in the client's config. Advanced Certificate Manager (paid) is the other option.

## 4. Protection (pick one per project)
- **Cloudflare Access, recommended:** each person gets a one-time code by email; you can see who opened the page.
  Set `GATE=off` on the project.
  1. Zero Trust (first time: pick a team name, Free plan) → Settings → Authentication → add **One-time PIN**.
  2. Access → Applications → Add → Self-hosted. Name `Offre <name>`, session 24 h.
     Public hostnames: `<name>.offers.mbayediouf.com` **and** `<name>-offers.pages.dev`.
  3. Policy `Client`: Allow, Include → Emails → the client's address(es) and yours. Login method: One-time PIN only.
  4. Optional: Pages project → Settings → General → Access policy → Enable (protects preview deployments).
- **Shared password:** set `OFFER_PASSWORD` as an **encrypted** variable (Settings → Variables and Secrets), then redeploy.
  Anyone with the link and the password gets in; you cannot see who.
- **Neither set:** the page answers 503 to everyone (fail closed).

## Notes
- `wrangler pages deploy` from Claude's sandbox fails (its proxy rewrites the upload token); use Git integration.
- A project created by Direct Upload cannot be switched to Git later.
- Cloudflare's zone-wide Email Obfuscation would break `mailto:` links under the page's CSP; the template wraps the body
  in `<!--email_off-->` to opt out.
