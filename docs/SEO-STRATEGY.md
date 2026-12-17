# Keyboard Adventure — SEO strategy

Product-specific application of the commercial SEO playbook (intent → crawlable tech → one H1 per page → trust → internal links → re-audit).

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
| `npm run test:seo` | Title/description length, landings, privacy leak scan, artifact presence |

Verify **anonymous** HTML after deploy (not only `npm run dev`).

## Page map (one intent each)

| URL | Intent |
| --- | --- |
| `/` | Brand + primary commercial query + play canvas + crawlable parent article |
| `/typing-games-for-kids` | Head term “typing games for kids” |
| `/learn-to-type-for-kids` | “learn to type” ages 4–8 |
| `/preschool-keyboard-practice` | Preschool / kindergarten |
| `/finger-placement-for-kids` | Finger hints / home-row geography |
| `/home-row-keys-for-kids` | Home-row F/J anchors |
| `/free-typing-practice-for-children` | Free / no signup / no ads |
| `/abc-typing-for-kids` | Letter recognition → keys |
| `/parents` | Privacy, settings, lesson unlock |

Home keeps a **full-viewport game** (`#play`). Crawlable copy lives in `SeoHomeArticle` below the fold so kids still get the product and crawlers still get H1 + FAQ + internal links.

## Content rules (product-safe)

1. **H1** matches the commercial query in plain language.
2. **Title** ≤ ~60–70 chars; **description** ~70–160 chars; unique per URL.
3. FAQ answers must match real product behavior (wrong keys never skip, layouts, camera gate).
4. **Never** put child names, `localStorage` keys, or progress tokens in titles, body, URLs, or JSON-LD.
5. Every topic page CTAs back to `/#play` and links sibling topics.
6. Prefer accuracy claims over “best typing app” hype.

## Audit loop

1. Run `npm run test:seo` and `npm run test` (seo unit cases).
2. Optional: Playwright `tests/e2e/seo.spec.ts`.
3. After deploy: open `/robots.txt`, `/sitemap.xml`, `/`, one landing — check title, H1, canonical host.
4. Search Console / analytics (Vercel Analytics is page views only; add GA4 Measurement ID only if you want full GA).
5. Only then add more landings — do not spawn thin pages for every keyword.

## When the custom domain arrives

1. Set `NEXT_PUBLIC_SITE_URL=https://your-domain`.
2. Re-check sitemap + canonical + OG.
3. Move Search Console property to the new host; keep redirects from the Vercel URL if it was indexed.
