# Adding a client proposal

1. **Create the folder:** `npm run new-client -- <name>` (lowercase, e.g. `dpgi`). This creates `clients/<name>/`.
   For a hand-made page instead of the template, see "Two kinds of client" in CLAUDE.md (example: `clients/dpgi/`).
2. **Fill `clients/<name>/config.json`:** replace every "À COMPLÉTER". Keep fees, budget and terms as "À définir ensemble"
   unless agreed with the client. Check `hostname` is `<name>.offers.mbayediouf.com` (or `<name>-offers.mbayediouf.com`
   if the certificate check in DEPLOY.md failed).
3. **Screenshots:** put them in `clients/<name>/assets/` (WebP, about 1280 px wide for desktop shots).
   **Fictional data only.** Reference them from a `gallery` section with `alt` text, `width` and `height`.
4. **Build and look:** `npm run build -- --client=<name>`, then `npm run preview` (or open `dist/index.html`).
   Check desktop and phone width, links, contact buttons.
5. **Search the config for real data before committing:** names, phone numbers, emails other than yours.
6. **Commit and push.** Nothing deploys yet: each client needs its own Pages project.
7. **Cloudflare (DEPLOY.md):**
   - create the Pages project `<name>-offers` from this repo with `CLIENT=<name>`
   - add the domain `<name>.offers.mbayediouf.com`, then check the certificate
   - protection: Cloudflare Access (one-time PIN to the client's email) and `GATE=off`, **or** a password in `OFFER_PASSWORD`
8. **Test in a private window**, including the `*.pages.dev` address, before sending the link.
