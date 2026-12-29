# SEO audit — Local Reset Academy

29 December 2026 — preliminary, incomplete. Production unchanged.

## Evidence
- GSC figures supplied by owner: 8 indexed, 10 discovered not indexed, 5 crawled not indexed, 4 noindex, 2 clicks. Individual URLs not supplied.
- package.json: Next 16.1.1.
- app/page.tsx: server component; canonical /; title advertises course while hero offers webinar. Approved strategy: brand-wide training title, webinar remains primary CTA.
- app/layout.tsx: metadataBase uses academyConfig.siteUrl; EducationalOrganization JSON-LD.
- lib/academy-config.ts: siteUrl uses NEXT_PUBLIC_APP_URL, falling back to production domain. Risk of wrong SEO origin if environment differs; actual environment not verified.
- app/robots.ts: permits crawling and advertises sitemap; no preview-specific rule in this file. HTTP headers not verified.
- app/sitemap.ts: /, /areas, /rutas, /empresas, /curso-podcast-madrid, /estudio-podcast-madrid, freeArticleSlugs. No explicit standalone IA course or webinar URL. Do not add guessed routes; home already serves webinar.

## Priorities
P0: verify private webinar and premium payloads, preview indexing, HTTP status and robots headers. P1: align home metadata; separate SEO origin from operational URL; inventory actual routes and verify sitemap/canonical coverage. P2: mobile performance, cross-site links and content quality. Potential cannibalization of Madrid podcast pages is unverified.

## Release gates
Full route inventory, anonymous HTML and hydration inspection, HTTP checks, GSC URL exports, build, preview, registration/Brevo/consent/UTM/Meta regression tests, owner approval. No production merge or deployment. No migration. No invented course content. No changes to private access or tracking.
