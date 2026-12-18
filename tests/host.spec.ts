import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";

function button(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true });
}

test("host manages guest status, potluck, requests, check-in and filtered export", async ({
  page,
}) => {
  await page.goto("/demo/host");
  await button(page, "Potluck").click();
  await expect(page.getByText(/8 dishes and 1 contribution/)).toBeVisible();
  await button(page, "Requests").click();
  await expect(page.getByText(/Vegetarian guest/)).toBeVisible();
  await button(page, "Guests").click();
  const query = page.getByRole("searchbox");
  await query.fill("No matching name");
  await expect(page.getByText("No matching guests.")).toBeVisible();
  await expect(button(page, "Export CSV")).toBeDisabled();
  await button(page, "Clear filters").click();
  await query.fill("Ayla");
  const ayla = page.getByRole("button", { name: /Ayla Sample/ });
  const downloaded = page.waitForEvent("download");
  await button(page, "Export CSV").click();
  const csv = await readFile(await (await downloaded).path(), "utf-8");
  expect(csv).toContain("Ayla Sample");
  expect(csv).not.toContain("Rafi Sample");
  await ayla.click();
  await button(page, "Move to waitlist").click();
  await page.getByLabel("Reservation status").selectOption("Waitlist");
  await expect(ayla).toContainText("Waitlist");
  await ayla.click();
  await button(page, "Confirm party").click();
  await button(page, "Clear filters").click();
  await ayla.click();
  await button(page, "Check in party").click();
  await page.reload();
  await expect(ayla).toContainText("Checked in");
  await ayla.click();
  await button(page, "Undo check-in").click();
  await ayla.click();
  await button(page, "Cancel RSVP").click();
  await button(page, "Remove party").click();
  await expect(ayla).toHaveCount(0);
  await button(page, "Reset demo").click();
  await button(page, "Reset all demo data").click();
  await expect(ayla).toContainText("Confirmed");
});

test("create, edit, publish, unpublish and duplicate a sample gathering", async ({
  page,
}) => {
  await page.goto("/demo/host");
  await button(page, "New gathering").click();
  const popup = page.getByRole("dialog");
  await popup.getByLabel("Gathering name").fill("April game night");
  await popup.getByLabel("Event type").selectOption("Game night");
  await popup.getByLabel("Venue").fill("Demo kitchen");
  await popup.getByLabel("Neighborhood").fill("Chicago");
  await popup.getByLabel("Starts").fill("2099-04-05T18:30");
  await popup.getByLabel("Ends").fill("2099-04-05T16:30");
  await popup.getByLabel("Description").fill("Sample event");
  await popup.getByLabel("Menu").fill("Lassi\nSamosas");
  await popup.getByLabel("Registration question").fill("Which game?");
  await popup.getByLabel("Enable potluck").check();
  await button(page, "Save draft").click();
  await expect(popup.getByRole("alert")).toContainText("after the start");
  await popup.getByLabel("Ends").fill("2099-04-05T20:30");
  await button(page, "Save draft").click();
  await expect(
    page.getByRole("heading", { name: "April game night" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Preview" })).toHaveAttribute(
    "href",
    /^\/events\/gathering-/,
  );
  await button(page, "Publish").click();
  await button(page, "Edit event").click();
  await expect(popup.getByLabel("Starts")).toHaveValue("2099-04-05T18:30");
  await expect(popup.getByLabel("Menu")).toHaveValue("Lassi\nSamosas");
  await popup.getByLabel("Capacity").fill("16");
  await button(page, "Save changes").click();
  await button(page, "Edit menu").click();
  await popup.getByLabel("Menu").fill("Chai");
  await button(page, "Save menu").click();
  await button(page, "Unpublish").click();
  await button(page, "Duplicate").click();
  await expect(popup.getByLabel("Menu")).toHaveValue("Chai");
  await button(page, "Save draft").click();
  await expect(
    page.getByRole("heading", { name: "Copy of April game night" }),
  ).toBeVisible();
});

test("small screen event picker, inbox, newsletter, reset", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 690 });
  await page.goto("/demo/host");
  await page.getByLabel("Select gathering").selectOption("winter-table");
  await expect(
    page.getByRole("heading", { name: "A Winter Supper" }),
  ).toBeVisible();
  await button(page, "New gathering").click();
  expect(
    await page
      .getByRole("dialog")
      .evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /Inbox/ }).click();
  await button(page, "Mark as read").click();
  await button(page, "Mark unread").click();
  await button(page, "Newsletter").click();
  await button(page, "Remove mona@example.com").click();
  await button(page, "Remove subscriber").click();
  await expect(page.getByText("mona@example.com")).toHaveCount(0);
  await button(page, "Reset demo").click();
  await button(page, "Reset all demo data").click();
  await expect(page.getByLabel("Select gathering")).toHaveValue("ludo-club");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});

test("menu edits sync across host tabs and prevent stale overwrites", async ({
  page,
  context,
}) => {
  const other = await context.newPage();
  for (const tab of [page, other]) {
    await tab.goto("/demo/host");
    await button(tab, "Edit menu").click();
  }
  await other.getByLabel("Menu (one dish per line)").fill("Chai and biscuits");
  await button(other, "Save menu").click();
  await expect(page.getByRole("alert")).toContainText("changed in another tab");
  await expect(button(page, "Save menu")).toBeDisabled();
  await page.keyboard.press("Escape");
  await button(page, "Edit menu").click();
  await expect(page.getByLabel("Menu (one dish per line)")).toHaveValue(
    "Chai and biscuits",
  );
});
