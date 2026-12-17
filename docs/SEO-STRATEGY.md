# Keyboard Adventure — SEO strategy

Product-specific application of the commercial SEO playbook (intent → crawlable tech → one H1 per page → trust → internal links → re-audit).

## Positioning

**Little fingers. Big adventures.** A gentle introduction to typing for children learning a keyboard for the first time (ages ~4–8). Compete on specialized beginner experience — not against every general typing platform.

## Commercial job

| Layer | Decision |
| --- | --- |
| Buyer | Parents (and teachers) searching for kids typing practice |
| Child | Ages ~4–8 learning letters and first keys |
| Primary queries | `typing games for kids`, free / preschool / ABC / finger / learn to type |
| Action | Open `/#play` and practice — no signup |
| Trust | No ads, no accounts, name never in URL/SEO, progress local-only |

Do **not** optimize for adult WPM drills, paid courses, or app-store installs. That is not this product.

## Machine layer (must stay green)

| Asset | Role |
| --- | --- |
| `src/app/robots.ts` → `/robots.txt` | Allow money URLs; allow `/llms.txt` for AI bots; **disallow `/dev`** |
| `src/app/sitemap.ts` → `/sitemap.xml` | Home + every `SEO_PAGES` slug only |
| Canonical / OG | `siteUrl()` + `NEXT_PUBLIC_SITE_URL` when custom domain ships |
| JSON-LD | Organization, WebSite, WebApplication (free), HowTo, FAQPage |
| `public/llms.txt` | Short product facts for assistants — no invented accounts/ads |
| HTTP `Link` header | Points agents at `/llms.txt`, sitemap, humans.txt without HTML parse |
| `Accept: text/markdown` | Middleware returns markdown for `/` and SEO landings |
| `npm run test:seo` | Title/description length, landings, privacy leak scan, artifact presence |

DNS-AID (`_index._agents…` SVCB) needs DNS zone control — not available on `*.vercel.app`. Add it when a custom domain is under your DNS.

Verify **anonymous** HTML after deploy (not only `npm run dev`). Confirm indexing in Google Search Console (human step).

## Page map (one intent each)

| URL | Intent (do not overlap) |
| --- | --- |
| `/` | **Owns** general “typing games for kids” + play canvas + crawlable parent article |
| `/typing-games-for-kids` | Accuracy-first **beginner keyboard games** (not a second homepage) |
| `/learn-to-type-for-kids` | Lesson path / ages 4–5 and 6–8 |
| `/preschool-keyboard-practice` | Preschool / kindergarten / classroom rotation |
| `/finger-placement-for-kids` | Finger hints / home-row geography |
| `/home-row-keys-for-kids` | Home-row F/J anchors |
| `/free-typing-practice-for-children` | Trust: no ads, no signup, device-local privacy |
| `/abc-typing-for-kids` | Letter recognition → keys |
| `/parents` | Settings, layouts, lesson unlock |
| `/privacy` | Child privacy detail (COPPA-minded claims) |
| `/about` | Why the product exists / brand story |
| `/teachers` | Classroom / homeschool use without student accounts |

Home keeps a **full-viewport game** (`#play`). Crawlable copy lives in `SeoHomeArticle` below the fold so kids still get the product and crawlers still get H1 + FAQ + internal links.

**Anti-cannibalization:** do not create near-identical pages for keyword variants. Homepage is the authoritative destination for broad free-typing-game searches.

## Content rules (product-safe)

1. **H1** matches the page’s unique commercial intent in plain language.
2. **Title** ≤ ~60–70 chars and includes **Keyboard Adventure** where space allows; **description** ~70–160 chars; unique per URL.
3. FAQ answers must match real product behavior (wrong keys never skip, layouts, camera gate).
4. **Never** put child names, `localStorage` keys, or progress tokens in titles, body, URLs, or JSON-LD.
5. Every topic page CTAs back to `/#play` and links sibling topics.
6. Prefer accuracy claims over “best typing app” hype.
7. Do not manufacture review schema; WebApplication offer price 0 is enough without fake ratings.

## Audit loop

1. Run `npm run test:seo` and `npm run test` (seo unit cases).
2. Optional: Playwright `tests/e2e/seo.spec.ts`.
3. After deploy: open `/robots.txt`, `/sitemap.xml`, `/`, one landing — check title, H1, canonical host.
4. Search Console / analytics (Vercel Analytics is page views only; add GA4 Measurement ID only if you want full GA — never ad pixels).
5. Only then add more landings (worksheets, finger chart) — do not spawn thin pages for every keyword.

## When the custom domain arrives

1. Set `NEXT_PUBLIC_SITE_URL=https://your-domain`.
2. Re-check sitemap + canonical + OG.
3. Move Search Console property to the new host; keep redirects from the Vercel URL if it was indexed.
