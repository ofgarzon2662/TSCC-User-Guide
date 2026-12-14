import {test, expect} from "@playwright/test";
import {expectAccessible} from "./accessibility.mjs";

for (const [query, route, id] of [
  ["Open OnDemand", "", "open-ondemand"],
  ["Service Fees", "condo/", "guide-condo-service-fees"],
  ["Join the Hotel Program", "hotel/", "guide-hotel-join-the-hotel-program"],
  ["How to Request Access", "nist-800-171/", "guide-nist-800-171-how-to-request-access"],
]) {
  test(`local search opens the owning passage for ${query}`, async ({page}, testInfo) => {
    await page.goto(".");
    const input = page.getByRole("searchbox", {name: "Search documentation"});
    await input.fill(query);
    await input.press("Enter");
    await expect(page.getByRole("heading", {level: 1})).toContainText(query);
    const result = page.locator(`main a[href*="#${id}"]`).first();
    await expect(result).toHaveAccessibleName(/opens in new tab/);
    await expect(result).not.toContainText(/opens in new tab/i);
    await expect(result.locator("svg")).toBeVisible();
    if (route === "") await expectAccessible(page, testInfo, "results");
    const pending = page.waitForEvent("popup");
    await result.press("Enter");
    const destination = await pending;
    await expect(destination.locator("#" + id)).toBeVisible();
    const url = new URL(destination.url());
    expect(url.pathname).toBe("/TSCC-User-Guide/" + route);
    expect(url.searchParams.has("_highlight")).toBe(true);
    expect(url.hash).toBe("#" + id);
    await destination.close();
  });
}
