# Worker

Permanent Cloudflare Worker `git-fed-links` serves the whole Git-FED Links
page at `/`, `/index.html`, and `/links`, plus `/health` JSON.

- Source: `src/worker.js` + `src/site.js` (the single-file page, images inline).
- The repository `index.html` + `assets/` + `app.js` is the same page split
  for GitHub Pages and editing.
- HTML is served with no CSP and no X-Frame-Options so the page can be
  embedded whole-page in Google Sites. Do not add frame blockers.
- Deploy is direct Cloudflare API multipart upload (wrangler is not used on
  the build machine), followed by enabling the workers.dev subdomain.
- The public home is fedpromptly.com. Workers.dev URLs stay out of public copy.
