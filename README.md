# New Mini App — Minimal Quickstart Scaffold

This project is a minimal scaffold to create a Base Mini App following the docs quickstart. It includes a `minikit.config.ts` and a minimal Farcaster manifest in `app/.well-known/farcaster.json`.

How to run locally

```bash
cd ~/new-mini-app
npm install
npm run dev
```

When you're ready to publish:

- Deploy to Vercel (or any host that gives you a public domain).
- Use https://www.base.dev/preview?tab=account to generate `accountAssociation` fields and paste them into `minikit.config.ts`.
- Push to `main` and let Vercel auto-deploy your production site.

Files of interest:
- `minikit.config.ts` — configure your mini app manifest and `accountAssociation`.
- `app/.well-known/farcaster.json` — the manifest served at `/.well-known/farcaster.json`.
