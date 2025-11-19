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

How to push to GitHub and deploy to Vercel

1) Create a GitHub repo (web UI) named `new-mini-app` and copy the SSH or HTTPS remote URL.

2) Run these commands locally to push the code and trigger Vercel deploys:

```bash
cd ~/new-mini-app
git remote add origin git@github.com:<your-username>/new-mini-app.git  # or the https URL
git branch -M main
git push -u origin main
```

3) Import the repository into Vercel (https://vercel.com/new) and set `NEXT_PUBLIC_ROOT_URL` to the production URL in Vercel's Environment Variables if you want absolute URLs in the manifest.

4) After deployment, go to https://www.base.dev/preview?tab=account and paste your app domain (example: `your-app.vercel.app`) to generate the `accountAssociation` object. Paste that into `minikit.config.ts` and push to `main` to update the deployed manifest.

Notes
- The repository includes a GitHub Actions workflow at `.github/workflows/ci.yml` that runs `npm ci` and `npm run build` on pushes to `main` and on PRs.
- If you prefer, I can create the GitHub repo for you (I will need your GitHub repo name and permission to push), and/or I can run the Vercel CLI deploy if you run `vercel login` in this terminal and allow me to run deploy commands locally.
