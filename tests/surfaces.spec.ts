import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { historyEvents } from "../lib/events";
import { seed } from "../lib/seed";

const pages = [
  "/",
  "/events",
  "/menus",
  "/our-story",
  "/gallery",
  "/contact",
  "/collaborate",
  "/faq",
  "/demo/host",
  ...[...historyEvents, ...seed.events].map((e) => "/events/" + e.id),
];
test("all published pages and internal links, images, noindex and accessibility", async ({
  page,
  request,
}) => {
  test.setTimeout(170000);
  const errors: string[] = [],
    urls = new Set<string>();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  for (const path of pages) {
    const res = await page.goto(path);
    expect(res?.ok(), path).toBeTruthy();
    expect(res?.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page.locator("h1").first()).toBeVisible();
    if (path === "/")
      await expect(page.locator(".invite").first()).toBeVisible();
    if (path === "/events")
      await expect(page.locator(".event-row").first()).toBeVisible();
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((a) => a.getAttribute("href")!)))
      urls.add(href);
    for (const img of await page.locator("img").all()) {
      if (await img.isVisible()) {
        await img.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            img.evaluate((el) => (el as HTMLImageElement).naturalWidth),
          )
          .toBeGreaterThan(0);
      }
    }
    const result = await new AxeBuilder({ page }).analyze();
    expect
      .soft(
        result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        path,
      )
      .toEqual([]);
  }
  for (const href of urls)
    expect((await request.get(href)).ok(), href).toBeTruthy();
  expect([...new Set(errors)]).toEqual([]);
});
test("responsive layout at nine widths plus landscape", async ({ page }) => {
  test.setTimeout(120000);
  for (const path of pages
    .slice(0, 10)
    .concat("/events/ludo-club", "/events/wobbly-pottery")) {
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [
      320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 844,
    ]) {
      await page.setViewportSize({ width, height: width === 844 ? 390 : 900 });
      const dx = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect.soft(dx, path + " at " + width).toBeLessThanOrEqual(1);
    }
  }
});
