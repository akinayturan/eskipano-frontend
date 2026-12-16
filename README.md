# Eski Pano Frontend

The public frontend for [Eski Pano](https://eskipano.com), built with Next.js App Router, React, and TypeScript. It uses the AutoPress API to serve articles, pages, categories, and search in English, Turkish, and European Portuguese.

## Local development

Use Node.js 26 and npm. Run these commands from the repository root.

```sh
cp .env.example .env.local
npm ci
npm run dev
```

Open [localhost:3000](http://127.0.0.1:3000). The example configuration expects a local AutoPress API at `http://127.0.0.1:5088/api`. Set `NEXT_PUBLIC_API_URL` in `.env.local` if your API runs elsewhere.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL for the AutoPress API, including `/api`. |
| `NEXT_PUBLIC_SITE_URL` | Public site URL used for canonical URLs and metadata. |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` | Optional Google Analytics measurement ID. Leave it empty to disable analytics. |

## Build and deployment

```sh
npm run build
```

The production build generates a standalone Next.js server in `.next/standalone`. [GitHub Actions](.github/workflows/deploy.yml) builds pull requests and pushes to `main` using the committed `package-lock.json`.

Pushing a `v*` tag also packages the standalone server and its static assets, deploys the package over SSH, and creates a GitHub release after a successful deployment. The deploy job requires the repository secrets `DEPLOY_SSH_KEY` and `DEPLOY_KNOWN_HOSTS`.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the project structure, routing, and SEO implementation.
