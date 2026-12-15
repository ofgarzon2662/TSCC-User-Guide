import {test, expect} from "@playwright/test";

const companions = [
  ["TSCC Condo", "condo/", "guide-condo-service-fees"],
  ["TSCC Hotel", "hotel/", "guide-hotel-join-the-hotel-program"],
  ["TSCC NIST 800-171", "nist-800-171/", "guide-nist-800-171-how-to-request-access"],
];

for (const [name, route, section] of companions) {
  test(`${name} opens independently and links back to the guide`, async ({page, context}) => {
    await page.goto("./#guide-system-technical-summary");
    await page.getByRole("button", {name: /switch between dark and light mode/i}).first().press("Enter");
    const directory = page.getByRole("navigation", {name: "TSCC documents"});
    const link = directory.getByRole("link", {name: name + " (opens in new tab)", exact: true});
    await expect(link).toHaveText(name);
    await expect(link.locator("svg")).toBeVisible();
    await link.focus();
    const original = await page.evaluate(() => ({href: location.href, scroll: scrollY}));
    const pending = context.waitForEvent("page");
    await link.press("Enter");
    const companion = await pending;
    await expect(companion).toHaveURL(new RegExp("/TSCC-User-Guide/" + route + "$"));
    await expect(companion.locator("main h1")).toContainText(name);
    await expect(companion.locator("html")).toHaveAttribute("data-theme", "dark");
    expect(await companion.evaluate(() => window.opener === null)).toBe(true);
    const back = companion.getByRole("navigation", {name: "TSCC documents"}).getByRole("link", {name: "TSCC User Guide (opens in new tab)"});
    const returnPage = context.waitForEvent("page");
    await back.click();
    const guide = await returnPage;
    await expect(guide.locator("main h1")).toHaveText("TSCC User Guide");
    await guide.close();
    await companion.close();
    expect(await page.evaluate(() => ({href: location.href, scroll: scrollY}))).toEqual(original);
    await page.goto(route + "#" + section);
    await expect(page.locator("#" + section)).toBeVisible();
    const costs = page.getByRole("link", {name: "modified total direct costs (MTDC)"});
    const sameLine = await costs.evaluate(link => {
      const end = link.lastChild;
      const period = link.closest("strong").nextSibling;
      if (end?.nodeType !== Node.TEXT_NODE || period?.textContent !== ".") return false;
      const mark = new Range();
      mark.setStart(end, end.length - 1);
      mark.setEnd(end, end.length);
      const close = mark.getBoundingClientRect();
      mark.selectNodeContents(period);
      return Math.abs(mark.getBoundingClientRect().bottom - close.bottom) < 2;
    });
    expect(sameLine).toBe(true);
  });
}
