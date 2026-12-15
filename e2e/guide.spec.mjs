import {test, expect} from "@playwright/test";
import {expectAccessible} from "./accessibility.mjs";

for (const route of [".", "condo/", "hotel/", "nist-800-171/", "search/"]) {
  test(`landmarks, keyboard skip, and accessible themes at ${route}`, async ({page}, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    expect((await page.goto(route)).ok()).toBeTruthy();
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", {level: 1})).toBeVisible();
    await expect(main).not.toContainText("Source on the SDSC website");
    if (route === ".") {
      await expect(main.locator(".guide-hero + .guide-layout")).toHaveCount(1);
      await expect(main.locator(".guide-lead, .guide-shortcuts")).toHaveCount(0);
      await expect(main.getByRole("columnheader", {name: "Node type", exact: true})).toHaveCount(1);
      await expect(main.getByRole("columnheader", {name: "Language", exact: true})).toHaveCount(3);
    }
    await page.keyboard.press("Tab");
    if (await page.evaluate(() => document.activeElement === document.body)) await page.keyboard.press("Tab");
    const skip = page.getByRole("link", {name: /skip to main content/i});
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await page.keyboard.press("Tab");
    // The empty search page has no action in main. Its next link is in the footer.
    await expect(page.locator(route === "search/" ? "footer :focus" : "main :focus")).toHaveCount(1);
    await expectAccessible(page, testInfo, "light");
    const toggle = page.getByRole("button", {name: /switch between dark and light mode/i}).first();
    await toggle.press("Enter");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expectAccessible(page, testInfo, "dark");
    await toggle.press("Enter");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    expect(errors).toEqual([]);
  });
}

test("the hardware diagram enlarges and all four retained images load", async ({page}) => {
  let images = 0;
  for (const path of [".", "condo/", "hotel/", "nist-800-171/"]) {
    await page.goto(path);
    const migrated = page.locator("main img");
    for (const img of await migrated.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate(el => el.complete && el.naturalWidth > 0 && !!el.alt.trim())).toBe(true);
      images++;
    }
  }
  expect(images).toBe(4);
  await page.goto("./#guide-system-hardware-specifications");
  const link = page.getByRole("link", {name: "View full-size diagram of the TSCC hardware"});
  await expect(link).toHaveAttribute("href", "/TSCC-User-Guide/img/tscc/tscc-hardware-topology.svg");
  await expect(link.getByRole("img")).toHaveAttribute("src", await link.getAttribute("href"));
});
