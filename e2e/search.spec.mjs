import {test, expect} from "@playwright/test";
import {expectAccessible} from "./accessibility.mjs";

test("search accepts keyboard input at 320 pixels with 200% text", async ({page}) => {
  await page.setViewportSize({width: 320, height: 740});
  await page.goto(".");
  const enlarge = () => page.addStyleTag({content: "html { font-size: 200% !important; }"});
  await enlarge();
  const input = page.getByRole("searchbox", {name: "Search documentation"});
  await expect(input).toBeInViewport({ratio: 1});
  const query = "Open OnDemand";
  await input.pressSequentially(query);
  await expect(input).toHaveValue(query);
  // A collapsed input still accepts keystrokes. Check its actual text area.
  expect(await input.evaluate(el => {
    const css = getComputedStyle(el);
    const textWidth = el.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
    return textWidth >= 2 * parseFloat(css.fontSize);
  })).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.setViewportSize({width: 320, height: 256});
  const back = page.getByRole("button", {name: "Back to top"});
  await back.focus();
  await expect(back).toBeInViewport({ratio: 1});
  await expect.poll(() => page.evaluate(() => {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    return offset <= innerHeight / 2 && document.documentElement.scrollWidth <= innerWidth;
  })).toBe(true);
  await page.setViewportSize({width: 320, height: 740});
  await input.press("Enter");
  await expect(page.getByRole("heading", {level: 1})).toContainText(query);
  await enlarge();
  await expect(page.locator('main a[href*="#open-ondemand"]').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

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
    if (route === "") {
      await expectAccessible(page, testInfo, "results-light");
      await page.getByRole("button", {name: /switch between dark and light mode/i}).first().press("Enter");
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      await expect(result).toBeVisible();
      await expectAccessible(page, testInfo, "results-dark");
    }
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
