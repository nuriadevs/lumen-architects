import { expect, test } from "@playwright/test";

test.describe("Mobile navigation", () => {
  test.use({
    viewport: {
      width: 390,
      height: 844,
    },
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/en");
  });

  test("opens and closes the mobile menu", async ({ page }) => {
    const menuButton = page.getByRole("button", {
      name: "Menu",
      exact: true,
    });

    const dialog = page.getByRole("dialog", {
      name: "Menu",
      exact: true,
    });

    await menuButton.click();

    await expect(dialog).toBeVisible();

    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

    await dialog.getByRole("button", { name: "Close menu" }).click();

    await expect(dialog).not.toBeVisible();

    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  });

  test("closes with Escape and restores focus", async ({ page }) => {
    const menuButton = page.getByRole("button", {
      name: "Menu",
      exact: true,
    });

    await menuButton.focus();
    await menuButton.press("Enter");

    const dialog = page.getByRole("dialog", { name: "Menu" });

    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(dialog).not.toBeVisible();
    await expect(menuButton).toBeFocused();
  });

  test("navigates to a section and closes the menu", async ({ page }) => {
    await page.getByRole("button", { name: "Menu", exact: true }).click();

    const dialog = page.getByRole("dialog", { name: "Menu" });

    await dialog
      .getByRole("link", {
        name: "Projects",
        exact: true,
      })
      .click();

    await expect(dialog).not.toBeVisible();

    await expect(page).toHaveURL(/#projects$/);
  });

  test("closes when switching to desktop resolution", async ({ page }) => {
    await page.getByRole("button", { name: "Menu", exact: true }).click();

    const dialog = page.getByRole("dialog", { name: "Menu" });

    await expect(dialog).toBeVisible();

    await page.setViewportSize({
      width: 1440,
      height: 900,
    });

    await expect(dialog).not.toBeVisible();

    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  });

  test("changes the language from the mobile menu", async ({ page }) => {
    await page.getByRole("button", { name: "Menu", exact: true }).click();

    const dialog = page.getByRole("dialog", { name: "Menu" });

    await dialog.getByRole("link", { name: /Español/i }).click();

    await expect(page.locator("html")).toHaveAttribute("lang", "es");

    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});
