import { expect, test } from "@playwright/test";

test.describe("Localized navigation", () => {
  test("loads the Spanish homepage", async ({ page }) => {
    await page.goto("/es");

    await expect(page.locator("html")).toHaveAttribute("lang", "es");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Espacios que respiran luz",
      }),
    ).toBeVisible();
  });

  test("loads the English homepage", async ({ page }) => {
    await page.goto("/en");

    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Spaces that breathe light",
      }),
    ).toBeVisible();
  });
});
