import {test, expect} from "@playwright/test";
import {expectAccessible} from "./accessibility.mjs";

test("access headings and tree agree, and anchored links clear the pinned rows", async ({page, isMobile}, testInfo) => {
  if (isMobile) await page.setViewportSize({width: 320, height: 740});
  const id = "guide-access-logging-in-for-general-use";
  await page.goto("./#" + id);
  const access = page.locator('[data-guide-section="access"]');
  await expect(access.locator("h3")).toHaveText([
    "Access policies", "Account options", "Sign-in methods", "Set up multiplexing for TSCC Host",
  ]);
  await expect(access.locator("h4")).toHaveCount(9);
  const visibleBelowHeader = locator => locator.evaluate(el => {
    const bottom = selector => document.querySelector(selector).getBoundingClientRect().bottom;
    const top = Math.max(bottom("header:has(.tscc-masthead)"), bottom(".guide-contents-mobile"));
    const bounds = el.getBoundingClientRect();
    return bounds.y >= top && bounds.bottom <= innerHeight;
  });
  await expect.poll(() => visibleBelowHeader(access.locator("#" + id))).toBe(true);
  await expect(page.locator(".guide-title-band")).not.toBeInViewport();
  if (isMobile) await page.locator(".guide-contents-mobile summary").press("Enter");
  const tree = page.getByRole("navigation", {name: "Guide contents"});
  const group = tree.getByRole("button", {name: "Collapse Sign-in methods"});
  await expect(group).toHaveAttribute("aria-expanded", "true");
  await expect(group).toHaveCSS("border-top-width", "0px");
  const box = await group.boundingBox();
  expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(24);
  await expect(tree.locator(`a[href="#${id}"]`)).toHaveAttribute("aria-current", "location");
  await tree.getByRole("button", {name: "Expand Access policies"}).press("Space");
  await tree.getByRole("link", {name: "Acceptable Use Policy", exact: true}).press("Enter");
  const policy = access.locator("#guide-access-acceptable-use-policy");
  await expect(policy).toBeFocused();
  await expect.poll(() => visibleBelowHeader(policy)).toBe(true);
  await testInfo.attach("access-hierarchy", {body: await page.screenshot(), contentType: "image/png"});
  await page.getByRole("button", {name: "Back to top"}).click();
  await expect.poll(() => page.evaluate(() => [scrollY, location.hash])).toEqual([0, ""]);
  await expect(page.locator(".guide-title-band")).toBeInViewport({ratio: 1});
  await expect(page.locator(".guide-context")).toBeInViewport({ratio: 1});
});

test("short viewports retain navigation and reading space after the title scrolls away", async ({page, isMobile}) => {
  await page.setViewportSize(isMobile ? {width: 320, height: 256} : {width: 568, height: 320});
  const target = page.locator("#guide-access-logging-in-for-general-use");
  await page.goto("./#guide-access-logging-in-for-general-use");
  const back = page.getByRole("button", {name: "Back to top"});
  await expect(back).toBeInViewport({ratio: 1});
  await expect(page.locator(".guide-title-band")).not.toBeInViewport();
  await expect.poll(() => target.evaluate(el => {
    const header = document.querySelector("header:has(.tscc-masthead)").getBoundingClientRect();
    const contents = document.querySelector(".guide-contents-mobile").getBoundingClientRect();
    const heading = el.getBoundingClientRect();
    return Math.abs(contents.top - header.bottom) <= 1 && heading.top >= contents.bottom &&
      heading.bottom <= innerHeight && document.documentElement.scrollWidth <= innerWidth;
  })).toBe(true);
  await back.press("Enter");
  await expect(page.locator(".guide-title-band")).toBeInViewport({ratio: 1});
  await expect(page.locator(".guide-context")).toBeInViewport({ratio: 1});
});

test("Tab leaves the mobile contents for an unobscured article control on the guide and NIST", async ({page, isMobile}) => {
  await page.setViewportSize(isMobile ? {width: 320, height: 740} : {width: 568, height: 320});
  for (const route of ["./#guide-access-logging-in-for-general-use", "nist-800-171/#guide-nist-800-171-rates"]) {
    await page.goto(route);
    const contents = page.locator(".guide-contents-mobile");
    await contents.locator("summary").press("Enter");
    const last = contents.getByRole("link").last();
    await last.focus();
    await expect(last).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(contents).toHaveJSProperty("open", false);
    const next = page.locator(".guide-reading :focus");
    await expect(next).toHaveCount(1);
    await expect.poll(() => next.evaluate(el => {
      const box = el.getBoundingClientRect();
      const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      return el.contains(hit);
    })).toBe(true);
  }
});

test("contents disclosures preserve reading and focus at the selected subsection", async ({page, isMobile, context}, testInfo) => {
  const quotaId = "guide-storage-storage-limitations-and-quota";
  await page.goto("./#" + quotaId);
  const mobileToggle = page.locator(".guide-contents-mobile summary");
  if (isMobile) await mobileToggle.press("Enter");
  const tree = page.getByRole("navigation", {name: "Guide contents"});
  const quota = tree.locator(`a[href="#${quotaId}"]`);
  await expect(quota).toBeVisible();
  await expect(page.locator("#" + quotaId)).toBeVisible();
  const collapse = tree.getByRole("button", {name: "Collapse Storage and data transfer", exact: true});
  await collapse.press("Enter");
  await expect(quota).toHaveCount(0);
  await expect(tree.locator('[aria-current="location"]')).toHaveText("Storage and data transfer");
  await expect(page.locator("#" + quotaId)).toBeVisible();
  await tree.getByRole("button", {name: "Expand Storage and data transfer", exact: true}).press("Enter");
  await expect(quota).toBeVisible();
  await expect(quota).toHaveAttribute("aria-current", "location");
  await expect(quota).toHaveAccessibleName("Storage Limitations and Quota, current section");
  for (const theme of ["light", "dark"]) {
    if (theme === "dark") {
      await page.getByRole("button", {name: /switch between dark and light mode/i}).first().press("Enter");
      // Leaving the mobile tree to change theme can close the disclosure.
      if (isMobile && !await tree.isVisible()) await mobileToggle.press("Enter");
    }
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await expect(quota).toBeVisible();
    await expectAccessible(page, testInfo, `expanded-${theme}`);
  }
  const home = tree.locator('a[href="#guide-storage-home-file-system-overview"]');
  await expect(home).toHaveText("Home File System Overview");
  await home.press("Enter");
  const heading = page.locator("#guide-storage-home-file-system-overview");
  await expect(heading).toBeFocused();
  await expect(page).toHaveURL(/#guide-storage-home-file-system-overview$/);
  expect(context.pages()).toHaveLength(1);
  await page.goBack();
  await expect(page).toHaveURL(new RegExp("#" + quotaId + "$"));
  await page.goForward();
  await expect(page).toHaveURL(/#guide-storage-home-file-system-overview$/);
  if (isMobile) await mobileToggle.press("Enter");
  await expect(home).toHaveAttribute("aria-current", "location");
  await expect(home).toHaveAccessibleName("Home File System Overview, current section");
});

test("quota and SSH commands occupy their own readable line", async ({page}) => {
  await page.goto("./#guide-storage-parallel-lustre-file-system");
  const quota = page.locator(".command-line code").filter({hasText: "lfs quota -uh $USER /tscc/lustre/ddn/scratch/$USER"});
  const ssh = page.locator(".command-line code").filter({hasText: "ssh <username>_cui@login-cui.tscc.sdsc.edu"});
  await expect(quota).toHaveCount(1);
  await expect(ssh).toHaveCount(1);
  await expect(page.getByText("lfs", {exact: true}).first()).toBeVisible();
  const original = "$ lfs quota -uh $USER /tscc/lustre/ddn/scratch/$USER";
  expect(await quota.textContent()).toBe(original);
  for (const theme of ["light", "dark"]) {
    if (theme === "dark") await page.getByRole("button", {name: /switch between dark and light mode/i}).first().press("Enter");
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const style = await quota.evaluate(el => ({font: getComputedStyle(el).fontFamily, display: getComputedStyle(el.parentElement).display}));
    expect(style.font).toMatch(/mono|consolas|courier/i);
    expect(style.display).toBe("block");
    const dark = theme === "dark";
    const accent = dark ? "rgb(212, 98, 173)" : "rgb(0, 98, 155)";
    const background = dark ? "rgb(0, 0, 0)" : "rgb(245, 240, 230)";
    const script = page.locator("pre code").filter({hasText: "#SBATCH"}).first();
    await expect(quota).toHaveCSS("color", accent);
    await expect(quota).toHaveCSS("background-color", background);
    await expect(script).toHaveCSS("background-color", background);
    await expect(script).toHaveCSS("color", dark ? "rgb(245, 240, 230)" : "rgb(24, 43, 73)");
    await expect(script.locator(".code-key").first()).toHaveCSS("color", accent);
  }
  await page.setViewportSize({width: 320, height: 720});
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await quota.scrollIntoViewIfNeeded();
  await page.emulateMedia({media: "print"});
  await expect(quota).toBeVisible();
  await expect(page.locator(".guide-reading p").first()).toHaveCSS("color", "rgb(0, 0, 0)");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(page.getByRole("navigation", {name: "Guide contents"})).toHaveCount(0);
});
