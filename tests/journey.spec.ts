import { test, expect, type Page } from "@playwright/test";
const button = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true });
test("a two-person potluck booking, menu change and reset sync across tabs", async ({
  page,
  context,
}) => {
  const host = await context.newPage();
  await host.goto("/demo/host");
  await page.goto("/events/ludo-club");
  const cta = button(page, "RSVP for demo");
  await cta.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cta).toBeFocused();
  await button(page, "Roll the dice").click();
  await expect(page.getByText(/You rolled/)).toBeVisible();
  await cta.click();
  await button(page, "Use sample guest").click();
  await button(page, "Continue").click();
  await page.getByLabel("Dish name").fill("Rose kulfi");
  await page.getByLabel("Category").selectOption("Desserts");
  await button(page, "Review RSVP").click();
  await button(page, "Confirm demo RSVP").click();
  await expect(page.getByRole("dialog")).toContainText("2 guests");
  await page.keyboard.press("Escape");
  await expect(page.locator("#potluck")).toContainText("15 guests");
  await expect(
    host.getByRole("button", { name: /Samira Sample/ }),
  ).toContainText("Rose kulfi");
  await button(host, "Potluck").click();
  await expect(
    host.getByText("Rose kulfi", { exact: false }).first(),
  ).toBeVisible();
  await button(host, "Edit menu").click();
  await host
    .getByLabel("Menu (one dish per line)")
    .fill("Masala chai\nAlmond cookies");
  await button(host, "Save menu").click();
  await expect(page.getByText("Almond cookies")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Almond cookies")).toBeVisible();
  await button(host, "Reset demo").click();
  await button(host, "Reset all demo data").click();
  await expect(page.getByText("Almond cookies")).toHaveCount(0);
  await expect(cta).toBeVisible();
});
test("discovery, bookmarking, filters, month navigation and sharing", async ({
  page,
}) => {
  await page.goto("/events");
  await button(page, "Save Ludo Club Potluck").click();
  await page.getByRole("link", { name: "Saved", exact: true }).click();
  await expect(page.locator(".event-row")).toHaveCount(1);
  await button(page, "Unsave Ludo Club Potluck").click();
  await expect(page.getByText("No saved gatherings yet.")).toBeVisible();
  await page.getByRole("link", { name: "Upcoming", exact: true }).click();
  if (await button(page, "Search & filter").isVisible())
    await button(page, "Search & filter").click();
  await page.getByRole("searchbox").fill("not-a-gathering");
  await expect(page.getByText("No gatherings found.")).toBeVisible();
  await button(page, "Clear filters").click();
  await page.getByLabel("Category").selectOption("Game night");
  await page
    .getByLabel("Location", { exact: true })
    .selectOption("Logan Square");
  await page.getByLabel("Event date").fill("2027-01-23");
  await expect(page.locator(".event-row")).toHaveCount(1);
  await button(page, "Calendar view").click();
  await button(page, "Next month").click();
  await expect(page.getByText(/No gatherings this month/)).toBeVisible();
  await button(page, "Previous month").click();
  await page.locator(".month-event").click();
  await expect(page).toHaveURL(/ludo-club/);
  await page.evaluate(() =>
    Object.defineProperty(navigator, "share", { value: undefined }),
  );
  await button(page, "Share").click();
  await expect(page.getByLabel("Invitation link")).toHaveValue(
    /events\/ludo-club$/,
  );
  await page.keyboard.press("Escape");
  await button(page, "Add to calendar").click();
  await expect(
    page.getByRole("link", { name: /Google Calendar/ }),
  ).toHaveAttribute("href", /20270123T230000Z/);
});
test("contact and newsletter send nothing and appear in the local inbox", async ({
  page,
}) => {
  await page.goto("/contact");
  const outgoing: string[] = [];
  page.on("request", (r) => {
    if (r.method() === "POST") outgoing.push(r.url());
  });
  await button(page, "Submit demo inquiry").click();
  await expect(page.locator("form [role=alert]")).toHaveCount(3);
  await page
    .getByLabel("What’s on your mind?")
    .selectOption("Venue partnership");
  await page.getByLabel("Name", { exact: true }).fill("Mira Sample");
  await page.getByLabel("Email", { exact: true }).fill("mira@example.com");
  await page.getByLabel("Expected guests").fill("15");
  await page
    .getByLabel("Tell us about your idea")
    .fill("Would a game night work?");
  await button(page, "Submit demo inquiry").click();
  await expect(page.getByText("In the demo inbox.")).toBeVisible();
  await page.getByLabel("Sample email for updates").fill("mira@example.com");
  await button(page, "Join demo newsletter").click();
  await expect(page.getByText(/on the demo list/)).toBeVisible();
  expect(outgoing).toHaveLength(0);
  await page.goto("/demo/host");
  await page.getByRole("button", { name: /Inbox/ }).click();
  await expect(page.getByText("Would a game night work?")).toBeVisible();
  await button(page, "Newsletter").click();
  await expect(page.getByText("mira@example.com")).toBeVisible();
});
test("mobile navigation, gallery and historical menu", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 730 });
  await page.goto("/");
  await button(page, "Open navigation").click();
  await page.getByRole("dialog").getByText("Gallery").click();
  await page
    .getByLabel("Filter photos by gathering")
    .selectOption("friendsgiving");
  await expect(page.getByText("2 photos")).toBeVisible();
  await page
    .getByRole("button", { name: /View photo/ })
    .first()
    .click();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("A bite to share");
  await page.keyboard.press("Escape");
  await button(page, "Open navigation").click();
  await page.getByRole("dialog").getByText("Menus").click();
  await page.getByText("Churro Halwa", { exact: true }).click();
  await expect(page.locator(".menu-paper")).toContainText("semolina");
  await page.getByLabel("Choose a gathering").selectOption("ludo-club");
  await expect(page.locator(".menu-paper")).toContainText("Masala chai");
});
