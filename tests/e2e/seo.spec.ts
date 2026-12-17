import { expect, test } from "@playwright/test";
import { seedChild } from "./helpers";

test("home is indexable and playable", async ({ page }) => {
  await seedChild(page);
  await page.goto("/");
  await expect(page).toHaveTitle(/Typing Games for Kids.*Keyboard Adventure/i);
  const description = page.locator('meta[name="description"]');
  await expect(description).toHaveAttribute("content", /little fingers|ages 4–8|no ads/i);
  await expect(page.getByTestId("lets-play")).toBeVisible();
  await expect(page.getByRole("button", { name: "Open parent settings" })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 1, name: /Free typing games for little learners/i }),
  ).toBeAttached();
  await expect(page.getByRole("link", { name: /Start Playing Free/i })).toBeAttached();
  await expect(page.getByRole("link", { name: /Guide for Parents/i })).toBeAttached();
});

test("long-tail landing is crawlable", async ({ page }) => {
  await page.goto("/typing-games-for-kids");
  await expect(page).toHaveTitle(/Beginner Keyboard Games for Kids/i);
  await expect(
    page.getByRole("heading", { level: 1, name: /Beginner keyboard games/i }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Start Keyboard Adventure/i })).toBeVisible();
});

test("trust pages are crawlable", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page).toHaveTitle(/Privacy/i);
  await expect(
    page.getByRole("heading", { level: 1, name: /Privacy for little learners/i }),
  ).toBeVisible();
});

test("robots and sitemap list topic pages", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain("Sitemap");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  expect(xml).toContain("typing-games-for-kids");
  expect(xml).toContain("preschool-keyboard-practice");
  expect(xml).toContain("home-row-keys-for-kids");
  expect(xml).toContain("parents");
  expect(xml).toContain("privacy");
  expect(xml).toContain("about");
  expect(xml).toContain("teachers");
  const robotsText = await robots.text();
  expect(robotsText).toMatch(/Disallow:\s*\/dev/i);
});

test("AEO link header and markdown negotiation", async ({ request }) => {
  const home = await request.get("/");
  expect(home.ok()).toBeTruthy();
  const link = home.headers()["link"] ?? "";
  expect(link).toMatch(/llms\.txt/);
  expect(link).toMatch(/describedby/i);
  const md = await request.get("/", {
    headers: { Accept: "text/markdown" },
  });
  expect(md.ok()).toBeTruthy();
  expect(md.headers()["content-type"] ?? "").toMatch(/text\/markdown/);
  const body = await md.text();
  expect(body).toMatch(/Little fingers/);
  expect(body).toContain("# ");
});
