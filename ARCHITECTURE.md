# AutoPress Frontend Architecture

This project follows the shared `template-frontend` / `nextjs-frontend` public
website pattern, adapted for a lean content site.

## Main Structure

```text
app/                  Next.js App Router pages and metadata
assets/               Theme and accessibility CSS modules imported by globals.css
layout/               Site shell: Layout, Header, Footer
components/           Reusable article, grid, sidebar, breadcrumb, pagination UI
modules/              Template-style page/post modules and metadata helpers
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
- `/sitemap.xml` is the primary sitemap index. Public chunks are exposed as
  `/sitemap-global-1.xml`, `/sitemap-page-N.xml`, and `/sitemap-post-N.xml`.
  The route is implemented manually so Search Console receives a concrete XML
  response with a non-zero `content-length`.
- Theme variables and dark-mode colors live in `assets/theme.css`; shared focus
  and skip-link accessibility helpers live in `assets/accessibility.css`.
- Google Analytics is included through `@next/third-parties/google` and controlled
  by `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID`.

## Intentional Differences From the Full Template

- The full template uses `assets/style.scss`; this project uses `app/globals.css`
  because it started as a compact Next.js site and has no Bootstrap/Sass need yet.
- Backend-driven slug rendering is routed through `modules/Page/PageModule.tsx`
  and `modules/Post/PostModule.tsx`. The detailed article renderers stay in
  `components/` because they are also reusable presentation components.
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

The GitHub Actions workflow provides these values because Next.js inlines
`NEXT_PUBLIC_*` variables during build.

Pushes to `main` and pull requests run the build. A `v*` tag also packages the
standalone server, deploys it over SSH, and creates a GitHub release after
deployment succeeds. Configure `DEPLOY_SSH_KEY` for the deployment account and
`DEPLOY_KNOWN_HOSTS` with the verified SSH host key for `y.robinsoft.org`.

## Validation

Run from this folder:

```bash
npm ci
npm run build
```
