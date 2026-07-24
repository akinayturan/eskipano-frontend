# AutoPress Frontend Architecture

This project follows the shared `template-frontend` / `nextjs-frontend` public
website pattern, adapted for a lean content site.

## Main Structure

```text
app/                  Next.js App Router pages and metadata
layout/               Site shell: Layout, Header, Footer
components/           Reusable article, grid, sidebar, breadcrumb, pagination UI
lib/                  API access, SEO JSON-LD helpers, pagination helpers
public/               Static logo, favicon, robots.txt
```

## Template Alignment

- Route files in `app/` stay server-first and fetch data through `lib/api.ts`.
- The root app shell is split into `layout/Layout.tsx`, `layout/Header/Header.tsx`,
  and `layout/Footer/Footer.tsx`.
- Backend HTML content is rendered only for trusted CMS fields.
- Dynamic slugs prioritize pages first and then posts, matching the WordPress-like
  URL behavior required by Eski Pano.
- SEO metadata and JSON-LD are generated from backend fields first, with readable
  fallbacks when optional SEO fields are absent.
- Google Analytics is included through `@next/third-parties/google` and controlled
  by `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID`.

## Intentional Differences From the Full Template

- The full template uses `assets/style.scss`; this project uses `app/globals.css`
  because it started as a compact Next.js site and has no Bootstrap/Sass need yet.
- The full template recommends `modules/{Type}` for larger route types. Current
  `PageArticle` and `PostArticle` components are small enough to remain in
  `components/`; move them into `modules/Page` and `modules/Post` if the route
  rendering grows.
- `tsconfig.json` keeps `allowJs: false` because the public frontend is TypeScript
  only.
- No public auth/session providers are included because Eski Pano public pages do
  not expose account, booking, upload, or admin-adjacent interactions.

## Environment

```text
NEXT_PUBLIC_API_URL=https://eskipano.com/api
NEXT_PUBLIC_SITE_URL=https://eskipano.com
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-64Z0WSB16W
```

The Gitea deploy workflow must provide these values because Next.js inlines
`NEXT_PUBLIC_*` variables during build.

## Validation

Run from this folder:

```bash
bun run build
```
