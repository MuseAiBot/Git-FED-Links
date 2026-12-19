# Changelog

## 0.1.0 - 2026-12-19

- Turned the Git-FED Links page into a repository and a permanent Cloudflare
  Worker (`git-fed-links`) on Git-FED's order.
- Extracted 5 embedded base64 images to `assets/` byte-identical; page logic
  extracted to `app.js`; Worker serves the single-file page from `src/site.js`.
- Replaced the captured Patreon checkout URL (session state params) with the
  stable patreon.com/c/FEDpromptly page.
- GitHub Workflow 1, 29 steps: README images first, Pages, PR, release,
  discussion, sponsorship before FUNDING, verify gate, labels, issues last.
