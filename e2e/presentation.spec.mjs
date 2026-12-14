import {test, expect} from "@playwright/test";

for (const route of [".", "condo/", "hotel/", "nist-800-171/", "search/"]) {
  test(`shared masthead and reading layout at ${route}`, async ({page, isMobile}, testInfo) => {
    if (isMobile) await page.setViewportSize({width: 320, height: 740});
    await page.goto(route);
    const masthead = page.getByRole("banner");
    const marks = [
      masthead.getByRole("img", {name: "San Diego Supercomputer Center", exact: true}),
      masthead.getByRole("img", {name: /UC San Diego.*School of Data Science and Computing/}),
    ];
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", {name: /switch between dark and light mode/i}).first().click();
      }
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      for (const mark of marks) {
        await expect(mark).toBeInViewport({ratio: 1});
        const size = await mark.evaluate(img => {
          const {width, height} = img.getBoundingClientRect();
          return {width, height, ratio: img.naturalWidth / img.naturalHeight};
        });
        expect(Number.isFinite(size.ratio)).toBe(true);
        expect(size.width).toBeGreaterThanOrEqual(150);
        expect(Math.abs(size.width / size.height - size.ratio)).toBeLessThan(.12);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      if (route !== "search/") {
        await testInfo.attach(`first-screen-${theme}`, {body: await page.screenshot(), contentType: "image/png"});
      }
    }
    if (route === "search/") return;

    const article = page.locator(".guide-reading");
    const tree = page.getByRole("navigation", {name: "Guide contents"});
    const disclosure = page.locator("summary").filter({hasText: "On this page"});
    if (route === "condo/" || route === "hotel/") {
      await expect(page.locator('nav[aria-label="Guide contents"]')).toHaveCount(0);
      await expect(disclosure).toHaveCount(0);
      const container = await page.locator(".guide-layout").boundingBox();
      expect((await article.boundingBox()).width).toBeCloseTo(container.width, 0);
    } else if (isMobile) {
      await disclosure.click();
      await expect(tree).toBeVisible();
    } else {
      await expect(tree).toBeVisible();
      const body = await article.boundingBox();
      expect((await tree.boundingBox()).x).toBeGreaterThanOrEqual(body.x + body.width);
    }
  });
}
