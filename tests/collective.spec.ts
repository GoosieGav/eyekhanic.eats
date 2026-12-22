import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { gatherings } from "../lib/content";
const paths = [
  "/",
  "/gatherings",
  "/our-story",
  "/merch",
  ...gatherings.map((g) => "/gatherings/" + g.slug),
];
function button(p: Page, name: string | RegExp) {
  return p.getByRole("button", { name, exact: typeof name === "string" });
}
async function scan(p: Page) {
  const a = await new AxeBuilder({ page: p }).analyze();
  expect
    .soft(
      a.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      p.url(),
    )
    .toEqual([]);
}
test("routes, links, loading, display, images, accessibility", async ({
  page,
}) => {
  test.setTimeout(150000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  for (const path of paths) {
    const r = await page.goto(path);
    expect(r?.status()).toBe(200);
    expect(r?.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("body")).not.toContainText(/\bEats\b/i);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images, (i) => {
          i.loading = "eager";
          return i.decode();
        }),
      );
    });
    await scan(page);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((a) => a.map((el) => el.getAttribute("href"))))
      expect(paths).toContain(href);
    for (const width of [
      320, 360, 390, 430, 768, 801, 850, 1024, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: 850 });
      expect
        .soft(
          await page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          ),
          path + " " + width,
        )
        .toBeLessThanOrEqual(1);
    }
  }
  expect(errors).toEqual([]);
});
test("explore and update a local RSVP", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Explore gatherings").click();
  await page.getByRole("link", { name: /Ludo Club/ }).click();
  await button(page, "RSVP for demo").click();
  await button(page, "Increase guests").click();
  await scan(page);
  await button(page, "Confirm demo RSVP").click();
  await expect(page.getByText(/2 guests for Ludo/)).toBeVisible();
  await button(page, "Done").click();
  await page.reload();
  await button(page, "Edit RSVP").click();
  await button(page, "Decrease guests").click();
  await button(page, "Save changes").click();
  await button(page, "Done").click();
  await button(page, "Edit RSVP").click();
  await button(page, "Cancel RSVP").click();
  await button(page, "Keep RSVP").click();
  await button(page, "Cancel RSVP").click();
  await button(page, "Remove RSVP").click();
  await expect(button(page, "RSVP for demo")).toBeVisible();
});
test("tote detail, bag, sizing and simulated order", async ({ page }) => {
  await page.goto("/merch");
  await button(page, /Skyline Tote/).click();
  await button(page, "On shoulder").click();
  await scan(page);
  await button(page, "Increase quantity").click();
  await button(page, /Add to bag.*56/).click();
  await expect(page.getByRole("dialog")).toContainText("Your bag");
  await button(page, /Decrease Chicago/).click();
  await scan(page);
  await page.keyboard.press("Escape");
  await page.reload();
  await button(page, /Collective Tee/).click();
  await expect(button(page, "Choose a size")).toBeDisabled();
  await button(page, "M").click();
  await button(page, /Add to bag/).click();
  await expect(page.getByRole("dialog")).toContainText("$60");
  await button(page, "Remove Collective Tee").click();
  await button(page, "Review order").click();
  await button(page, "Edit bag").click();
  await button(page, "Review order").click();
  await button(page, "Complete demo order").click();
  await expect(page.getByText(/No order was placed/)).toBeVisible();
  await button(page, "Done").click();
  await button(page, /Shopping bag, 0/).click();
  await expect(page.getByText(/Your bag is empty/)).toBeVisible();
});
test("mobile menu and focus return", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 });
  await page.goto("/");
  const menu = button(page, "Open menu");
  await menu.click();
  await scan(page);
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("link", { name: "Our story" }).click();
  await expect(page).toHaveURL(/our-story/);
  await expect(
    page.locator('main a[href*="instagram.com/eyekhanic.co"]'),
  ).toBeVisible();
});
test("homepage album, first visits and collection", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Take a look inside/ }).click();
  await expect(page).toHaveURL(/#inside/);
  await expect(page.getByText("Who taught you to play Ludo?")).toBeVisible();
  for (const href of [
    "/gatherings/block-printing",
    "/gatherings/mehfil",
    "/our-story",
    "/gatherings/ludo-club",
  ]) {
    await button(page, "Next story").click();
    await expect(page.locator("#inside a")).toHaveAttribute("href", href);
    await expect
      .poll(() =>
        page
          .locator("#inside img")
          .evaluate((i: HTMLImageElement) => i.naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  await button(page, "Previous story").click();
  await expect(page.getByText("Where should we meet next?")).toBeVisible();
  await button(page, "Where do you meet?").click();
  await expect(
    page.getByText(/We gather in different neighborhoods/),
  ).toBeVisible();
  await expect(button(page, "Can I come on my own?")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await scan(page);
  await button(page, /Skyline Tote/).click();
  await expect(
    page.getByRole("dialog", { name: "Chicago Skyline Tote" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "Shop merch" }).click();
  await expect(page).toHaveURL(/merch/);
});
