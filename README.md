# Auz Gallery website preview

Static preview of the Auz Gallery website. Preview builds are `noindex, nofollow`.

## Requirements

- Node.js 20.3 or later (Node 22 recommended; see `.nvmrc`)
- npm

## Setup

```bash
npm ci
npm run build
```

Local development:

```bash
npm run dev
```

Typecheck:

```bash
npm run check
```

Serve the built site with Cloudflare Pages-style `_headers` and `_redirects`:

```bash
npm run serve:pages
```

Verify preview indexing directives:

```bash
npm run verify:preview
```

## Environment

- Default builds are previews. Pages include `noindex, nofollow`.
- `PUBLIC_SITE_ENV=production` may generate indexable pages, unless `CF_PAGES_BRANCH` is set to a branch other than `main`.
- `PUBLIC_GA4_ID` is optional and unused unless a production build, an ID, and visitor consent are all present. Preview builds make no analytics requests.

## Content configuration

Shared business details live in `src/config/site.ts`. Optional founder, Matterport embed and drone video slots are disabled.

This repository is a preview only. Do not treat it as a production launch.
