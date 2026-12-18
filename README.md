# offers

Proposal pages for prospective clients. One static page per client, one Cloudflare Pages project per client.

```bash
npm run build -- --client=cifod     # → dist/ (only CIFOD's files)
npm run preview                     # serve dist/ locally
npm run new-client -- <name>        # start a new client from template/starter
```

No dependencies (Node 18+). Rules for working in this repo: [CLAUDE.md](CLAUDE.md).
New client: [NEW-CLIENT.md](NEW-CLIENT.md). Cloudflare: [DEPLOY.md](DEPLOY.md).

| Client | Hostname | Pages project | Protection |
|---|---|---|---|
| cifod | cifod.offers.mbayediouf.com | cifod-offers | password (`OFFER_PASSWORD`) |
| dpgi | dpgi.offers.mbayediouf.com | dpgi-offers | password (`OFFER_PASSWORD`) |
| soleya | soleya.offers.mbayediouf.com | soleya-offers | password (`OFFER_PASSWORD`) |
