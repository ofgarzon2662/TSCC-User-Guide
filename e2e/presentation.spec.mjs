import {createHash} from "node:crypto";
import {test, expect} from "@playwright/test";

const tabIconHash = "3256a75a4fa73a8ad1009989f8354c9a9fe8f41d227d0e471d998216bfa43ce4";

for (const route of [".", "condo/", "hotel/", "nist-800-171/", "search/"]) {
  test(`shared masthead and reading layout at ${route}`, async ({page, isMobile}, testInfo) => {
    if (isMobile) await page.setViewportSize({width: 320, height: 740});
    await page.goto(route);
    const masthead = page.getByRole("banner");
    const back = page.getByRole("button", {name: "Back to top"});
    const title = page.locator("main .guide-title-band");
    await expect(page.getByRole("button", {name: /back to top/i, includeHidden: true})).toHaveCount(1);
    const marks = [
      masthead.getByRole("img", {name: "San Diego Supercomputer Center", exact: true}),
      masthead.getByRole("img", {name: /UC San Diego.*School of Data Science and Computing/}),
    ];
    for (const theme of ["light", "dark"]) {
      // The same navy-on-white icon must work even when the two themes differ.
      const colorScheme = theme === "light" ? "dark" : "light";
      await page.emulateMedia({colorScheme});
      if (theme === "dark") {
        await page.getByRole("button", {name: /switch between dark and light mode/i}).first().click();
      }
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      const tabIcon = page.locator('head link[rel~="icon"]');
      await expect(tabIcon).toHaveCount(1);
      await expect(tabIcon).toHaveAttribute("href", "/TSCC-User-Guide/img/brand/sdsc-tab.png");
      expect(await tabIcon.getAttribute("media")).toBeNull();
      const icon = await page.request.get(await tabIcon.evaluate(link => link.href));
      expect(icon.ok()).toBe(true);
      expect(createHash("sha256").update(await icon.body()).digest("hex")).toBe(tabIconHash);
      await expect(back).toBeInViewport({ratio: 1});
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
        await expect(title).toBeInViewport({ratio: 1});
        await testInfo.attach(`first-screen-${theme}`, {body: await page.screenshot(), contentType: "image/png"});
      }
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await expect(page.getByRole("contentinfo")).toBeInViewport();
      await expect(masthead).toBeInViewport({ratio: 1});
      await expect(back).toBeInViewport({ratio: 1});
      if (route !== "search/") await expect(title).not.toBeInViewport();
      await back.press("Enter");
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      await expect(page.locator("main h1")).toBeFocused();
      if (route !== "search/") await expect(title).toBeInViewport({ratio: 1});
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
