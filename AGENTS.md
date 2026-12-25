# AGENTS.md

Static one-pager for www.sporttheater.de (Münchner Sporttheater Ensemble). Plain HTML/CSS/JS in `site/`, no build step, no dependencies. Keep it that way.

## Workflow
- `main` is protected: work on a branch, open a PR, check the Cloudflare preview, squash-merge. Merging deploys production.
- Cloudflare Pages is connected to this repo (output dir `site`). There is no CI workflow and no token.
- Commit messages and PR titles: Conventional Commits, bare prefix, no scope.

## Hard rules
- No third-party requests at runtime, except the Plausible script. Fonts and images are self-hosted. Any other host breaks the CSP in `site/_headers` and the Datenschutz text.
- The Plausible snippet in `index.html` must stay byte-identical. The CSP allows it by sha256 hash, so a whitespace change blocks it. Recompute the hash and update `_headers` if it ever changes.
- External links use `target="_blank" rel="noopener noreferrer"`, exactly one `rel`.
- No cookies, no embeds, no forms (no backend). YouTube appears as plain links only.
- Copy is German. Use hyphens, not em-dashes.
- Before merging layout or head changes, run Lighthouse (mobile and desktop). Target is 100 in every category. It needs Node 22+ and `CHROME_PATH` set to a Chromium browser.

## Facts that are not obvious
- Canonical host is `https://www.sporttheater.de/`. The bare domain redirects to `www` at Strato. DNS and the `@sporttheater.de` mailboxes also live at Strato. Never move MX, SPF or DMARC records.
- Anchors `#aktuell` and `#s-sam` are targets of the old Jimdo URLs in `site/_redirects`. Do not rename them without updating that file.
- Contact: `info@sporttheater.de`. Datenschutz: `datenschutz@sporttheater.de`. The Impressum is the club's (TSV Oberhaching-Deisenhofen e.V.) and must follow its published Impressum.
- Images are WebP, produced from the original photos, in 600/1200 px variants. Only ship files the page uses.
- Photos belong to the ensemble (credited "Privat" in the Impressum); the rights sit with the group.
- `site/img/logo.svg` is a trace of an old raster logo. Replace it if the club supplies the original vector.
- `TODO Sven:` HTML comments mark open decisions. Search for them before finishing.
