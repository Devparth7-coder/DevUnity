import { expect, test } from "@playwright/test";

test("landing page renders the primary product experience", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /build, learn, lead, and ship together/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /open dashboard/i })).toBeVisible();
  await expect(page.getByRole("navigation", { name: /primary navigation/i })).toBeVisible();
});
