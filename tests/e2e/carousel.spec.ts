import { expect, test } from "@playwright/test";

test.describe("Hero carousel", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/en");
  });

  test("displays the first slide initially", async ({ page }) => {
    const hero = page.locator("#home");

    await expect(hero.getByRole("status")).toContainText("Image 1 of 5");

    await expect(
      hero.getByRole("button", { name: "View previous image" }),
    ).toBeDisabled();

    await expect(
      hero.getByRole("button", { name: "View next image" }),
    ).toBeEnabled();
  });

  test("navigates between slides", async ({ page }) => {
    const hero = page.locator("#home");

    const nextButton = hero.getByRole("button", {
      name: "View next image",
    });

    const previousButton = hero.getByRole("button", {
      name: "View previous image",
    });

    const status = hero.getByRole("status");

    await nextButton.click();

    await expect(status).toContainText("Image 2 of 5");

    await previousButton.click();

    await expect(status).toContainText("Image 1 of 5");
  });

  test("disables the next button on the last slide", async ({ page }) => {
    const hero = page.locator("#home");

    const nextButton = hero.getByRole("button", {
      name: "View next image",
    });

    for (let slide = 2; slide <= 5; slide++) {
      await nextButton.click();

      await expect(hero.getByRole("status")).toContainText(
        `Image ${slide} of 5`,
      );
    }

    await expect(nextButton).toBeDisabled();

    await expect(
      hero.getByRole("button", { name: "View previous image" }),
    ).toBeEnabled();
  });

  test("disables parallax when reduced motion is enabled", async ({ page }) => {
    await page.emulateMedia({
      reducedMotion: "reduce",
    });

    const hero = page.locator("#home");

    await hero.getByRole("button", { name: "View next image" }).click();

    await expect(hero.getByRole("status")).toContainText("Image 2 of 5");

    await expect(hero.locator("[data-parallax]").nth(1)).toHaveCSS(
      "transform",
      "none",
    );
  });
});
