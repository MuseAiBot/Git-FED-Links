![Git-FED Links hero](images/hero.png)

# Git-FED Links

One page for every corner of Git-FED: the FedPromptly shop, FED-OS, Muse AI,
community and socials, latest video and posts, and support options behind an
18+ gate. Builder of FedOS, FedPromptly, and the Muse AI ecosystem.

![Git-FED Links overview](images/overview.png)

## What is on the page

- **00 / FOR SALE** - Ai agent Automations guide ($24), DA + Bluesky Creator
  Playbook ($14), AI Short-Form Video System tutorial ($34), all through
  fedpromptly.com/shop.
- **01 / BUILD** - FedPromptly, FED-OS, Muse AI (code 5F2V31), and the most
  starred GitHub projects, loaded live.
- **02 / SAY HI** - Discord, Echoed, Bluesky, X, Facebook, YouTube, TikTok,
  Jabburr, Whop.
- **03 / WATCH** - latest video embed.
- **04 / GO DEEPER** - Membership, storefront, Fanvue, DeviantArt, Substack,
  WordPress blog, email.
- **Support (18+)** - GitHub Sponsors, Buy Me a Coffee, NOWPayments, Stripe,
  PayPal, Patreon, Ko-fi, behind an age gate.
- Live follower counts (Bluesky, GitHub, DeviantArt) and latest Bluesky posts.

## Two ways it runs

- **GitHub Pages**: `index.html` + `app.js` + `assets/` (images extracted
  from the original single file, byte-identical).
- **Permanent Cloudflare Worker** `git-fed-links`: `src/worker.js` serves the
  whole single-file page (`src/site.js`) so it can be embedded whole-page in
  Google Sites. See `docs/worker.md`.

## Rules

- Dark theme, gold accent. No frame blockers on the Worker HTML.
- Payment and support links are Git-FED's own. Public embed keys only
  (Stripe publishable key, PayPal client id) - never secret keys in this repo.
- Adults 18+ for the support section.

Built Dec 19, 2026 with GitHub Workflow 1, 29 steps, README images first,
issues last. Version 0.1.0.
