import { getWrongInstruction, spokenKey } from "@/lib/audio/speechPhrases";
import { pickFreshItem, pickItem } from "@/lib/random";
import {
  DEFAULT_SITE_URL,
  SEO_PAGES,
  SITE_DESCRIPTION,
  SITE_TITLE,
  jsonLd,
  seoPageBySlug,
  seoPageJsonLd,
  siteUrl,
} from "@/lib/seo";
import { markdownForPath, prefersMarkdown } from "@/lib/seoMarkdown";
import { afterEach, describe, expect, it, vi } from "vitest";

describe("speech phrases", () => {
  it("stays silent on the first miss", () => {
    expect(getWrongInstruction("j", 1)).toBeNull();
    expect(getWrongInstruction("j", 2)).toContain("jay");
    expect(getWrongInstruction("j", 3)).toContain("You can do it");
    expect(spokenKey(" ")).toBe("space bar");
  });
});

describe("random", () => {
  it("picks without repeating when possible", () => {
    expect(pickItem(["a"], () => 0)).toBe("a");
    expect(pickFreshItem(["a", "b"], "a", () => 0)).toBe("b");
    expect(pickFreshItem(["a", "b"], "z", () => 0)).toBe("a");
    expect(() => pickItem([])).toThrow(/at least one item/);
  });
});

describe("seo", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  function clearSiteUrlEnv() {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    vi.stubEnv("VERCEL_URL", "");
  }

  it("describes the app without child data", () => {
    const data = jsonLd();
    const blob = JSON.stringify(data);
    expect(data["@graph"]?.some((node) => node["@type"] === "WebApplication")).toBe(
      true,
    );
    expect(blob).toContain("Keyboard Adventure");
    expect(blob).not.toMatch(/Fatima|caspar_id|progress-v1/i);
    expect(siteUrl()).toMatch(/^https?:\/\//);
  });

  it("targets commercial parent queries in title and description", () => {
    expect(SITE_TITLE.toLowerCase()).toMatch(/typing games for kids/);
    expect(SITE_DESCRIPTION.toLowerCase()).toMatch(/free/);
    expect(SITE_DESCRIPTION.toLowerCase()).toMatch(/4–8|4-8/);
    expect(SITE_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it("ships long-tail landings for partial matches", () => {
    expect(SEO_PAGES.length).toBeGreaterThanOrEqual(10);
    expect(seoPageBySlug("typing-games-for-kids")?.h1).toMatch(/beginner keyboard/i);
    expect(seoPageBySlug("home-row-keys-for-kids")?.h1).toMatch(/home row/i);
    expect(seoPageBySlug("privacy")?.h1).toMatch(/privacy/i);
    expect(seoPageBySlug("about")?.h1).toMatch(/about/i);
    expect(seoPageBySlug("teachers")?.h1).toMatch(/teachers/i);
    expect(seoPageBySlug("missing")).toBeUndefined();
    const page = seoPageBySlug("preschool-keyboard-practice");
    expect(page).toBeTruthy();
    const ld = seoPageJsonLd(page!);
    expect(JSON.stringify(ld)).toContain("BreadcrumbList");
    expect(JSON.stringify(ld)).not.toMatch(/Fatima/i);
  });

  it("keeps topic pages distinct from homepage commercial query", () => {
    const games = seoPageBySlug("typing-games-for-kids")!;
    const free = seoPageBySlug("free-typing-practice-for-children")!;
    expect(games.title.toLowerCase()).not.toMatch(/^free typing games for kids/);
    expect(free.h1.toLowerCase()).toMatch(/without ads|no signup|without signup/);
    expect(SITE_TITLE).toMatch(/Keyboard Adventure/);
  });

  it("keeps canonical on the live host by default", () => {
    clearSiteUrlEnv();
    expect(siteUrl()).toBe(DEFAULT_SITE_URL);
  });

  it("rejects unsafe site URLs", () => {
    clearSiteUrlEnv();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "javascript:alert(1)");
    expect(siteUrl()).toBe(DEFAULT_SITE_URL);
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "not a url");
    expect(siteUrl()).toBe(DEFAULT_SITE_URL);
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "ftp://files.example");
    expect(siteUrl()).toBe(DEFAULT_SITE_URL);
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://user:secret@example.com");
    expect(siteUrl()).toBe(DEFAULT_SITE_URL);
  });

  it("prefers NEXT_PUBLIC_SITE_URL when safe", () => {
    clearSiteUrlEnv();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com/app/");
    expect(siteUrl()).toBe("https://example.com/app");
  });

  it("serves markdown negotiation for home and landings", () => {
    expect(prefersMarkdown("text/markdown")).toBe(true);
    expect(prefersMarkdown("text/html")).toBe(false);
    expect(prefersMarkdown("text/markdown;q=0.9, text/html;q=0.8")).toBe(true);
    expect(prefersMarkdown("text/html;q=1, text/markdown;q=0.5")).toBe(false);
    const home = markdownForPath("/");
    expect(home).toMatch(/Little fingers/);
    expect(home).toContain("/privacy");
    expect(markdownForPath("/privacy")).toMatch(/Privacy for little learners/);
    expect(markdownForPath("/missing-page")).toBeNull();
  });
});
