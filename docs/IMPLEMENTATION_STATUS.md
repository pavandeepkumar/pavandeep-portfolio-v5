# SEO and utility rollout

## Phase 0 — audit, 29 December 2026

Production baseline at ae53793 on pavandeep.in. Vercel served 30 published articles in search, RSS and the sitemap. The preceding release check covered 102 pages and 21 assets. The owner reported Google Search Console sitemap submission. Coverage, Bing verification, query data, field vitals, hosting quotas and analytics consent are unknown. No traffic estimate or analytics SDK was added.

| Routes | Source and decision |
| --- | --- |
| /, /experience/, /learn/, /versions/ | app/(current), shared Frame, Geist and existing blue artwork |
| /projects/ and eight detail URLs | v6/content.js, preserve project evidence and diagrams |
| /blog/ and 30 guides | blog/catalog.json and blog/data.js, preserve published selection |
| /blog/category/*, /blog/tag/*, /blog/search/ | Keep search, tags and single-entry categories out of the index |
| /v2/ through /v5/ and nested paths | Independent noindex archives. Preserve /v6/* redirect to the current paths |
| /sitemap.xml, /robots.txt, /rss.xml | app/sitemap.js, app/robots.js and app/rss.xml/route.js. HTTPS and trailing slashes except files |
| /about/, /contact/, /privacy/, /terms/ | Missing at baseline. Add direct navigation and descriptive metadata |
| /tools/, /tools/developer/, /tools/text/, /tools/[slug]/ | Missing at baseline. Share registry with navigation and sitemap |

Next.js 16, React 19, MDX and highlight.js are already installed. No processing library or paid service is required for this batch. Current pages have no detected usage analytics. Avoid shipping tool engines on portfolio pages. Do not expose the planning Markdown in production. The untracked public/portfolio-seo folder contains implementation instructions and should stay out of deployment.

## Release checklist

- [x] Phase 0 inventory and baseline
- [x] Phase 1 metadata, schema, navigation, author and contact routes, CI
- [x] Phase 2a five browser tools with tests, safeguards and contextual links
- [x] Production build, route and browser checks
- [ ] After release inspect representative URLs, sitemap coverage, Bing and field vitals
- [ ] Phase 2b evaluate PDF and image libraries, worker memory limits, consent and file fixtures before enabling those categories
- [ ] Phase 3 prioritize further utilities from actual query and reliability data

No additional publication, DNS changes, tracking or spend authorized for this batch. Review indexing and broken links weekly. Revisit similar queries monthly.

## Local test report

pnpm test passed the 30-article checks and five utility engines. pnpm lint runs TypeScript and passed. A transient write error interrupted the first production build. The retry completed with 150 static pages. The production preview passed scripts/check-portfolio.mjs for 114 pages and 21 assets. An unknown tool returned HTTP 404.

Headless Chromium ran all five workspaces with examples, keyboard activation and reset. The JSON test covered error recovery, a test clipboard, a download and a unique marker check against request URLs and bodies. No marker was observed. The mobile checks used a 360 px viewport and reduced motion. No browser errors were observed. The new workflow is configured but has not run on GitHub.

## Follow-up checks

Before release check Safari and Firefox, real mobile devices, screen readers, high-volume input performance, schema validation and share previews. The workspace respects OS dark mode. The surrounding portfolio retains its light design. No third-party processing libraries were added. The current CSP limits framing, base URLs and object embeds. A full script policy, dependency vulnerability audit, field metrics and analytics consent review remain separate work.
