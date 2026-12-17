import {
  HOME_FAQS,
  SEO_PAGES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_TITLE,
  type SeoPage,
} from "@/lib/seo";

function quality(accept: string, type: string): number {
  const escaped = type.replace("/", "\\/");
  const match = accept.match(
    new RegExp(`${escaped}\\s*(?:;\\s*q\\s*=\\s*([0-9.]+))?`, "i"),
  );
  if (!match) return -1;
  return match[1] !== undefined ? Number.parseFloat(match[1]) : 1;
}

/** Prefer markdown when Accept ranks text/markdown at least as high as text/html. */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const accept = acceptHeader.toLowerCase();
  if (!accept.includes("text/markdown")) return false;
  const md = quality(accept, "text/markdown");
  if (md < 0) return false;
  const html = quality(accept, "text/html");
  if (html < 0) return true;
  return md >= html;
}

function homeMarkdown(): string {
  const topics = SEO_PAGES.map((page) => `- [${page.h1}](/${page.slug})`).join(
    "\n",
  );
  const faqs = HOME_FAQS.map((item) => `### ${item.q}\n\n${item.a}`).join(
    "\n\n",
  );
  return `# ${SITE_TITLE}

${SITE_TAGLINE}

${SITE_DESCRIPTION}

## Play

Open [/#play](/#play) for free typing games for kids ages 4–8. No accounts. No ads. Progress stays on this device.

## Guides

${topics}

## FAQ

${faqs}
`;
}

function pageMarkdown(page: SeoPage): string {
  const sections = page.sections
    .map((section) => `## ${section.heading}\n\n${section.body}`)
    .join("\n\n");
  const faqs = page.faqs
    .map((item) => `### ${item.q}\n\n${item.a}`)
    .join("\n\n");
  return `# ${page.h1}

${page.intro}

[Start ${SITE_NAME}](/#play)

${sections}

## FAQ

${faqs}

[Home](/) · [Parents](/parents) · [Privacy](/privacy)
`;
}

/** Markdown body for Accept: text/markdown negotiation on indexable routes. */
export function markdownForPath(pathname: string): string | null {
  const clean = pathname.replace(/\/$/, "") || "/";
  if (clean === "/") return homeMarkdown();
  if (clean.includes("/") && clean !== "/") {
    const slug = clean.slice(1);
    if (slug.includes("/")) return null;
    const page = SEO_PAGES.find((item) => item.slug === slug);
    return page ? pageMarkdown(page) : null;
  }
  return null;
}
