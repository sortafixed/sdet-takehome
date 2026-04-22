import { test, expect } from "@playwright/test";

test("login test", async ({ page }) => {
  await page.goto("https://stage.truelook.cloud");

  // TODO: update selectors to match your site
  await page.fill(
    'input[name="username"]',
    "gregory.wacker+stagewc3cu@truelook.com"
  );
  await page.fill('input[name="password"]', "H@ppyHippo3");

  await page.click('button[type="submit"]');

  // TODO: update this assertion based on successful login behavior
  await expect(page).toHaveURL(/dashboard|home|account/);
});
