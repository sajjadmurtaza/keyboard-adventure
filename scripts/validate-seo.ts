import { existsSync, readFileSync } from "fs";
import { join } from "path";
import {
  HOME_FAQS,
  SEO_PAGES,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_TITLE,
  jsonLd,
  siteUrl,
} from "../src/lib/seo";

let failed = 0;
function fail(msg: string) {
  failed += 1;
  console.error(`FAIL: ${msg}`);
}
function ok(msg: string) {
  console.log(`OK: ${msg}`);
}

if (!siteUrl().startsWith("http")) fail(`bad site url ${siteUrl()}`);
else ok(`site ${siteUrl()}`);

if (SITE_TITLE.length < 20 || SITE_TITLE.length > 70) fail(`title length ${SITE_TITLE.length}`);
else ok(`title ${SITE_TITLE.length}`);

if (SITE_DESCRIPTION.length < 70 || SITE_DESCRIPTION.length > 200) {
  fail(`description length ${SITE_DESCRIPTION.length}`);
} else ok(`description ${SITE_DESCRIPTION.length}`);

if (SITE_KEYWORDS.length < 12) fail("too few keywords");
else ok(`keywords ${SITE_KEYWORDS.length}`);

if (HOME_FAQS.length < 6) fail("FAQ too small");
else ok(`FAQ ${HOME_FAQS.length}`);

if (SEO_PAGES.length < 5) fail("too few SEO landings");
else ok(`SEO landings ${SEO_PAGES.length}`);

const slugs = new Set<string>();
for (const page of SEO_PAGES) {
  if (slugs.has(page.slug)) fail(`duplicate slug ${page.slug}`);
  slugs.add(page.slug);
  if (page.title.length < 20 || page.title.length > 70) {
    fail(`landing title length ${page.slug} ${page.title.length}`);
  }
  if (page.description.length < 70 || page.description.length > 200) {
    fail(`landing description length ${page.slug} ${page.description.length}`);
  }
  if (page.sections.length < 2) fail(`thin landing ${page.slug}`);
  if (page.faqs.length < 2) fail(`landing FAQ too small ${page.slug}`);
  const blob = `${page.title}\n${page.description}\n${page.h1}\n${page.intro}\n${page.sections
    .map((s) => `${s.heading}\n${s.body}`)
    .join("\n")}\n${page.faqs.map((f) => `${f.q}\n${f.a}`).join("\n")}`;
  if (/Fatima|caspar_id|progress-v1|localStorage/i.test(blob)) {
    fail(`landing leaked private/internal tokens ${page.slug}`);
  }
}
for (const required of [
  "home-row-keys-for-kids",
  "privacy",
  "about",
  "teachers",
  "typing-games-for-kids",
  "free-typing-practice-for-children",
]) {
  if (!slugs.has(required)) fail(`missing ${required} landing`);
}
const gamesTitle = SEO_PAGES.find((p) => p.slug === "typing-games-for-kids")?.title ?? "";
if (/^Free Typing Games for Kids/i.test(gamesTitle)) {
  fail("typing-games-for-kids title cannibalizes homepage");
}
if (!SITE_TITLE.includes("Keyboard Adventure")) {
  fail("SITE_TITLE missing brand");
}
ok("landing pages unique, sized, and privacy-clean");

const graph = jsonLd();
if (!graph["@graph"]?.length) fail("empty json-ld");
else ok(`json-ld nodes ${graph["@graph"].length}`);

const serialized = JSON.stringify(graph);
if (/Fatima|caspar_id|progress-v1/i.test(serialized)) {
  fail("json-ld leaked private/child tokens");
} else ok("json-ld has no child data");

for (const file of [
  "public/llms.txt",
  "public/humans.txt",
  "docs/SEO-STRATEGY.md",
  "src/app/robots.ts",
  "src/app/sitemap.ts",
  "src/app/apple-icon.tsx",
  "src/app/icon.tsx",
  "src/middleware.ts",
  "src/lib/seoMarkdown.ts",
  "src/components/seo/SeoHomeArticle.tsx",
  "src/app/[slug]/page.tsx",
]) {
  if (!existsSync(join(process.cwd(), file))) fail(`missing ${file}`);
}
ok("crawl artifacts present");

const nextConfig = readFileSync(join(process.cwd(), "next.config.ts"), "utf8");
if (!nextConfig.includes('rel="describedby"') || !nextConfig.includes("/llms.txt")) {
  fail("next.config missing AEO Link header for llms.txt");
} else ok("AEO Link header configured");

if (failed) {
  console.error(`\nSEO validation failed: ${failed}`);
  process.exit(1);
}
console.log("\nSEO validation passed — Keyboard Adventure EN");
