import { expect, test } from "@playwright/test";

test.describe("Projects section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/en");
  });

  test("displays six projects", async ({ page }) => {
    const projects = page.locator("#projects");

    await expect(projects.getByRole("listitem")).toHaveCount(6);
  });

  test("opens and closes the project information dialog", async ({ page }) => {
    const openButton = page.getByRole("button", {
      name: /^More info\s*:\s*Patio House$/i,
    });

    await openButton.click();

    const dialog = page.getByRole("dialog", {
      name: "Patio House",
    });

    await expect(dialog).toBeVisible();

    await expect(
      dialog.getByRole("heading", { name: "Patio House" }),
    ).toBeVisible();

    await expect(dialog.getByText("Floor area", { exact: true })).toBeVisible();

    await expect(dialog.getByText("186 m²", { exact: true })).toBeVisible();

    await dialog.getByRole("button", { name: "Close", exact: true }).click();

    await expect(dialog).not.toBeVisible();
  });

  test("closes the dialog with Escape and restores focus", async ({ page }) => {
    const openButton = page.getByRole("button", {
      name: /^More info\s*:\s*Patio House$/i,
    });

    await openButton.focus();
    await openButton.press("Enter");

    const dialog = page.getByRole("dialog", {
      name: "Patio House",
    });

    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(dialog).not.toBeVisible();

    await expect(openButton).toBeFocused();
  });
});
