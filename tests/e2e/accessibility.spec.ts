import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const WCAG_TAGS = [
  "wcag2a",
  "wcag2aa",
  "wcag21a",
  "wcag21aa",
  "wcag22a",
  "wcag22aa",
];

const locales = ["es", "en"] as const;

async function checkAccessibility(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

  expect(results.violations).toEqual([]);
}

test.describe("Accessibility", () => {
  test.use({
    reducedMotion: "reduce",
  });

  for (const locale of locales) {
    test(`/${locale} has no accessibility violations in light theme`, async ({
      page,
    }) => {
      await page.goto(`/${locale}`);

      await expect(page.locator("html")).toHaveClass(/\blight\b/);

      await checkAccessibility(page);
    });

    test(`/${locale} has no accessibility violations in dark theme`, async ({
      page,
    }) => {
      await page.goto(`/${locale}`);

      const themeToggle = page.getByRole("banner").getByRole("button", {
        name: /toggle theme|cambiar tema/i,
      });

      await expect(themeToggle).toHaveAccessibleName(
        /current theme|tema actual/i,
      );

      await themeToggle.click();

      await page
        .getByRole("menuitemradio", {
          name: /^(dark|oscuro)$/i,
        })
        .click();

      await expect(page.locator("html")).toHaveClass(/\bdark\b/);

      await checkAccessibility(page);
    });
  }

  test("mobile menu has no accessibility violations", async ({ page }) => {
    await page.setViewportSize({
      width: 390,
      height: 844,
    });

    await page.goto("/en");

    await page
      .getByRole("button", {
        name: "Menu",
        exact: true,
      })
      .click();

    await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();

    await checkAccessibility(page);
  });

  test("project dialog has no accessibility violations", async ({ page }) => {
    await page.goto("/en");

    await page
      .getByRole("button", {
        name: /^More info\s*:\s*Patio House$/i,
      })
      .click();

    await expect(
      page.getByRole("dialog", { name: "Patio House" }),
    ).toBeVisible();

    await checkAccessibility(page);
  });
});
