import { expect, test } from "@playwright/test";

test.describe("Theme switcher", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/en");

    const themeToggle = page
      .getByRole("banner")
      .getByRole("button", { name: /toggle theme/i });

    await expect(themeToggle).toHaveAccessibleName(/current theme/i);
  });

  test("uses light theme by default", async ({ page }) => {
    await expect(page.locator("html")).toHaveClass(/\blight\b/);
  });

  test("switches between light and dark themes", async ({ page }) => {
    const themeToggle = page
      .getByRole("banner")
      .getByRole("button", { name: /toggle theme/i });

    // Switch to dark theme.
    await themeToggle.click();

    await page.getByRole("menuitemradio", { name: "Dark" }).click();

    await expect(page.locator("html")).toHaveClass(/\bdark\b/);

    // Check the selected theme.
    await expect(themeToggle).toHaveAccessibleName(/current theme: dark/i);

    // Switch back to light theme.
    await themeToggle.click();

    await page.getByRole("menuitemradio", { name: "Light" }).click();

    await expect(page.locator("html")).toHaveClass(/\blight\b/);
  });

  test("persists the selected theme after reloading", async ({ page }) => {
    const themeToggle = page
      .getByRole("banner")
      .getByRole("button", { name: /toggle theme/i });

    await themeToggle.click();

    await page.getByRole("menuitemradio", { name: "Dark" }).click();

    await expect(page.locator("html")).toHaveClass(/\bdark\b/);

    await page.reload();

    await expect(page.locator("html")).toHaveClass(/\bdark\b/);

    await expect(themeToggle).toHaveAccessibleName(/current theme: dark/i);
  });

  test("follows the system color scheme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });

    const themeToggle = page
      .getByRole("banner")
      .getByRole("button", { name: /toggle theme/i });

    await themeToggle.click();

    await page.getByRole("menuitemradio", { name: "System" }).click();

    await expect(page.locator("html")).toHaveClass(/\bdark\b/);

    await expect(themeToggle).toHaveAccessibleName(/current theme: system/i);

    // Change the simulated system preference.
    await page.emulateMedia({ colorScheme: "light" });

    await expect(page.locator("html")).toHaveClass(/\blight\b/);

    // The selected option must remain System.
    await expect(themeToggle).toHaveAccessibleName(/current theme: system/i);
  });
});
