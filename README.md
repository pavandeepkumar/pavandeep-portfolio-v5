# Pavandeep Kumar’s portfolio

One Next.js App Router project serves the current site and its archives. Run all commands from the repository root. Use Node.js 22 and pnpm 10.26.1.

```sh
pnpm install --frozen-lockfile
pnpm dev --hostname 127.0.0.1 --port 3002
```

Open [the current site](http://127.0.0.1:3002/) or [the version gallery](http://127.0.0.1:3002/versions/).

## Editing a version

| URL | Pages | Content and styles |
| --- | --- | --- |
| / and /v6/ | app/(current) | v6 and public/assets |
| /v5/ | app/(v5) | src |
| /v4/ | app/(v4) | v4 and public/v4 |
| /v3/ | app/(v3) | v3 |
| /v2/ | app/(v2) | public/v2 |

The gallery reads `versions.js` in newest-first order. Edit the descriptions there. The thumbnails in `public/previews` are 1000 × 550 WebP captures. Each archive has its own root layout so global styles and themes stay separate. Use a full page link when crossing between versions.

V2 is adapted from the publicly rendered homepage at [its original deployment](https://pavandeep-portfolio-v2.vercel.app/). Its project links still go to that deployment. No private repository contents are included. The v2, v3 and v4 contact forms open a draft in the visitor’s email app.

## Adding a release

1. Keep the outgoing site's URLs under its own version prefix and update its internal links. Replace the outgoing alias in `next.config.mjs` with an alias for the new homepage.
2. Give the new current pages the root URLs. Add the archive to `versions.js` and save its thumbnail in `public/previews`. Keep archived pages set to noindex.
3. Update the current routes in `app/sitemap.js` and the canonical metadata in the current pages. The production domain is https://pavandeep.in.

## Production check

```sh
pnpm lint
pnpm build
pnpm start --hostname 127.0.0.1 --port 3002
```

With the production server running, use `node scripts/check-portfolio.mjs` in a second terminal. It checks version routes, local links, previews, indexing rules and the v6 alias.

For a future Vercel deployment use the repository root and the Next.js framework preset. Remove old Vite or v6 build and output overrides. No separate project or build command is needed for an archive.

## Engineering blog

Open /blog/ in development to review drafts. Use the catalogue and matching MDX files under blog. See docs/ARTICLE_TEMPLATE.md for the review process and docs/BLOG_MASTER_PLAN.md for outlines. Run pnpm test for content checks. Leave BLOG_PREVIEW unset in any hosted environment. Drafts are excluded from the default production build, RSS and sitemap.
