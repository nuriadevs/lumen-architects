import { expect, test } from "@playwright/test";

const locales = ["es", "en"] as const;

const viewports = [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
] as const;

test.describe("Responsive layout", () => {
  for (const locale of locales) {
    for (const viewport of viewports) {
      test(`/${locale} has no horizontal overflow at ${viewport.width}px`, async ({
        page,
      }) => {
        await page.setViewportSize(viewport);

        await page.emulateMedia({
          reducedMotion: "reduce",
        });

        await page.goto(`/${locale}`);

        await expect(page.locator("html")).toHaveAttribute("lang", locale);

        await expect(page.getByRole("main")).toBeVisible();

        await expect
          .poll(() =>
            page.evaluate(
              () =>
                document.documentElement.scrollWidth -
                document.documentElement.clientWidth,
            ),
          )
          .toBeLessThanOrEqual(1);
      });
    }
  }
});
