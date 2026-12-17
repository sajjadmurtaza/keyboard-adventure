import { expect, test } from "@playwright/test";
import { seedChild } from "./helpers";

test("home is indexable and playable", async ({ page }) => {
  await seedChild(page);
  await page.goto("/");
  await expect(page).toHaveTitle(/Typing Games for Kids/i);
  const description = page.locator('meta[name="description"]');
  await expect(description).toHaveAttribute("content", /Free typing games for kids/i);
  await expect(page.getByTestId("lets-play")).toBeVisible();
  await expect(page.getByRole("button", { name: "Open parent settings" })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 1, name: /Free typing games for kids/i }),
  ).toBeAttached();
  await expect(page.getByRole("link", { name: /typing games for kids/i }).first()).toBeAttached();
});

test("long-tail landing is crawlable", async ({ page }) => {
  await page.goto("/typing-games-for-kids");
  await expect(page).toHaveTitle(/Typing Games for Kids/i);
  await expect(
    page.getByRole("heading", { level: 1, name: /Typing games for kids/i }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Start Keyboard Adventure/i })).toBeVisible();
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
  const robotsText = await robots.text();
  expect(robotsText).toMatch(/Disallow:\s*\/dev/i);
});
