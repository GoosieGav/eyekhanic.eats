import { test, expect, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";

function button(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true });
}

test("RSVP validates the guest and dish, suggests alternatives, issues a PNG and supports edits and cancellation", async ({
  page,
}) => {
  await page.goto("/events/ludo-club");
  await button(page, "RSVP for demo").click();
  const dialog = page.getByRole("dialog");
  await button(page, "Continue").click();
  await expect(dialog.getByRole("alert")).toHaveCount(2);
  await dialog.getByLabel("Guest name").fill("Ira Sample");
  await dialog.getByLabel("Email").fill("ira@example.com");
  await dialog.getByLabel("Party size").selectOption("2");
  await button(page, "Continue").click();
  await button(page, "Review RSVP").click();
  await expect(dialog.getByRole("alert")).toHaveCount(2);
  const dish = dialog.getByLabel("Dish name");
  await dish.fill("Chicken Biryani");
  await expect(dialog.getByText(/already bringing/)).toBeVisible();
  await dish.fill("Rose kulfi");
  await expect(dialog.getByText(/already bringing/)).toHaveCount(0);
  await dialog.getByLabel("Category").selectOption("Desserts");
  await dialog.getByLabel("Ingredients").fill("Dairy");
  await dialog.getByLabel("Dietary preferences").fill("Vegetarian");
  await dialog.getByLabel("Accessibility").fill("Step-free access");
  await button(page, "Review RSVP").click();
  await expect(dialog).toContainText("Ira Sample · 2 guests");
  await expect(dialog).toContainText("Step-free access");
  await button(page, "Confirm demo RSVP").click();
  await expect(dialog).toContainText("Demo RSVP confirmed.");
  await expect(dialog).toContainText("2 guests");
  const downloaded = page.waitForEvent("download");
  await button(page, "Download ticket").click();
  const pass = await downloaded;
  expect(pass.suggestedFilename()).toMatch(/^eyekhanic-EE-[\dA-F]{8}\.png$/);
  const buffer = await readFile(await pass.path());
  expect(buffer.readUInt32BE(16)).toBe(1080);
  expect(buffer.readUInt32BE(20)).toBe(1320);
  await page.keyboard.press("Escape");
  await expect(page.locator("#potluck")).toContainText("Rose kulfi · Dairy");
  await page.reload();
  await button(page, "View ticket").click();
  await button(page, "Edit RSVP").click();
  await expect(dialog.getByLabel("Party size")).toHaveValue("2");
  await button(page, "Continue").click();
  await expect(dish).toHaveValue("Rose kulfi");
  await dialog.getByLabel(/Contribute/).check();
  await expect(dish).toHaveCount(0);
  await button(page, "Review RSVP").click();
  await button(page, "Save changes").click();
  await expect(dialog).toContainText("Contribution selected");
  await button(page, "Cancel RSVP").click();
  await button(page, "Keep RSVP").click();
  await button(page, "Cancel RSVP").click();
  await button(page, "Confirm cancellation").click();
  await expect(button(page, "RSVP for demo")).toBeVisible();
  await expect(page.locator("#potluck")).not.toContainText("Rose kulfi");
});

test("sold-out guests can join the demo waitlist without getting admission", async ({
  page,
}) => {
  await page.goto("/events/winter-table");
  await button(page, "Join waitlist").click();
  await button(page, "Use sample guest").click();
  await button(page, "Continue").click();
  await button(page, "Review RSVP").click();
  await button(page, "Join demo waitlist").click();
  await expect(page.getByRole("dialog")).toContainText(
    "No seats are reserved.",
  );
  await expect(button(page, "Download ticket")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(button(page, "View waitlist RSVP")).toBeVisible();
});

test("custom question, back navigation, 320px dialog width and calendar export", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto("/events/clay-and-chai");
  await button(page, "RSVP for demo").click();
  await button(page, "Use sample guest").click();
  await button(page, "Continue").click();
  const question = page.getByLabel(/Have you worked with clay/);
  await question.fill("First timer");
  await button(page, "Review RSVP").click();
  await button(page, "Back").click();
  await expect(question).toHaveValue("First timer");
  await button(page, "Review RSVP").click();
  await button(page, "Confirm demo RSVP").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Demo RSVP confirmed");
  expect(
    await dialog.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await dialog.getByRole("button", { name: "Add to calendar" }).click();
  const downloaded = page.waitForEvent("download");
  await button(page, "Download ICS").click();
  const ics = await readFile(await (await downloaded).path(), "utf8");
  expect(ics).toContain("DTSTART:20270314T190000Z");
  expect(ics).not.toContain("samira@example.com");
});
