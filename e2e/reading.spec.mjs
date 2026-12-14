import {test, expect} from "@playwright/test";
import {expectAccessible} from "./accessibility.mjs";

test("contents disclosures preserve reading and focus at the selected subsection", async ({page, isMobile, context}, testInfo) => {
  const quotaId = "guide-storage-storage-limitations-and-quota";
  await page.goto("./#" + quotaId);
  const mobileToggle = page.locator(".guide-contents-mobile summary");
  if (isMobile) await mobileToggle.press("Enter");
  const tree = page.getByRole("navigation", {name: "Guide contents"});
  const quota = tree.getByRole("link", {name: "Storage Limitations and Quota", exact: true});
  await expect(quota).toBeVisible();
  await expect(page.locator("#" + quotaId)).toBeVisible();
  const collapse = tree.getByRole("button", {name: "Collapse Storage and data transfer", exact: true});
  await collapse.press("Enter");
  await expect(quota).toHaveCount(0);
  await expect(page.locator("#" + quotaId)).toBeVisible();
  await tree.getByRole("button", {name: "Expand Storage and data transfer", exact: true}).press("Enter");
  await expect(quota).toBeVisible();
  await expectAccessible(page, testInfo, "expanded");
  const home = tree.getByRole("link", {name: "Home File System Overview", exact: true});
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
