# Tech for Social Justice: website

One-page static site built with Astro 5 (no UI framework, plain CSS). Inter is self-hosted
via `@fontsource-variable/inter`, so no requests go to Google Fonts.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # type-check
pnpm build      # static output in dist/
SITE_URL=https://example.org pnpm build   # override the site address (default in astro.config.mjs)
```

## Where things live

- `src/data/site.ts`: organisation facts and repeated copy (work, issues, paths, bank details).
- `src/styles/global.css`: design tokens (OKLCH, original mockup hex in comments), buttons, grids.
- `src/components/`: one component per page section.
