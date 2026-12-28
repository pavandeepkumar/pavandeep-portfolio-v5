# Portfolio engineering

Run pnpm from the repository root. The current site lives in app/(current). Versions 2 through 5 use independent layouts. Preserve their CSS isolation and version prefixes. Use next/link for navigation and a button for a state change.

Read docs/ARTICLE_TEMPLATE.md before editing the publication. Keep confidential material, internal document identifiers, credentials and customer data out of public content. Project inspiration and example implementations must be distinguished. Obtain author review before marking an article published.

Run pnpm lint, pnpm test and pnpm build. With a server running, run node scripts/check-portfolio.mjs against its base URL. Check mobile, keyboard navigation and reduced motion when changing interactions.
