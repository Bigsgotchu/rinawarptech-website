# RinaWarp Website

Production deploys from `public/` only. Historical reports, duplicate site exports, old experiments, and obsolete pages are not part of the deploy root.

## Structure

- `public/` - Cloudflare Pages deploy output
- `public/assets/css/` - shared CSS
- `public/assets/js/` - customer-facing JavaScript
- `public/assets/images/` - customer-facing images
- `components/` - shared navigation/footer partials for future page generation
- `redirects/redirects.conf` - source redirect rules mirrored into `public/_redirects`
- `scripts/build.sh` - local static validation
- `tests/` - link and SEO checks
- `archive/` - local ignored archive of obsolete material

## Commands

```bash
bash scripts/build.sh
npx wrangler pages deploy public --project-name rinawarptech-website
```

## Navigation

The standard public navigation is:

Products, Matter Intelligence, Docs, Agents, Team, Pricing, Download, Account.

## Redirect Rules

Critical retired routes:

- `/music-video-creator` -> `/products/`
- `/music-video-creator.html` -> `/products/`
- `/pricing.html` -> `/pricing/`
- `/download.html` -> `/download/`
- `/index.html` -> `/`

## Contact

Support: support@rinawarptech.com
