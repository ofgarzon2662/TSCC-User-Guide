import {test, expect} from "@playwright/test";
import siteConfig from "../docusaurus.config.mjs";

// Resolved against the official guide, in keyboard order, including our TSCC shortcuts.
const destinations = [
  ["Data Center Status", "https://www.sdsc.edu/support/data_center_status.html"],
  ["Support", "https://www.sdsc.edu/support/index.html"],
  ["Business Office", "https://www.sdsc.edu/about/business_office/index.html"],
  ["Staff Directory", "https://www.sdsc.edu/cgi-bin/staff_dir.cgi"],
  ["Contact Us", "https://www.sdsc.edu/contact.html"],
  ["Facebook", "https://www.facebook.com/SanDiegoSupercomputerCenter"],
  ["Twitter/X", "https://twitter.com/SDSC_UCSD"],
  ["Instagram", "https://www.instagram.com/sdsc_ucsd/"],
  ["LinkedIn", "https://www.linkedin.com/company/san-diego-supercomputer-center"],
  ["Flickr", "https://www.flickr.com/photos/75819710@N05/"],
  ["YouTube", "https://www.youtube.com/SanDiegoSupercomputerCenter"],
  [/sign up for news/i, "https://www.sdsc.edu/news/subscribe.html"],
  ["Official TSCC site", "https://www.sdsc.edu/systems/tscc/index.html"],
  ["TSCC support", "mailto:tscc-support@ucsd.edu"],
  ["Source repository", `https://github.com/${siteConfig.organizationName}/${siteConfig.projectName}`],
  ["Terms of Use", "https://www.sdsc.edu/terms_of_use.html"],
  ["Privacy Policy", "https://www.sdsc.edu/privacy_policy.html"],
  ["Site Map", "https://www.sdsc.edu/sitemap.html"],
  [/give to sdsc/i, "https://giveto.ucsd.edu/giving/home/add-gift"],
  ["UC San Diego", "https://ucsd.edu/"],
];

test("SDSC footer links, marks and keyboard order in both themes", async ({page, isMobile}, testInfo) => {
  if (isMobile) await page.setViewportSize({width: 320, height: 740});
  await page.goto("condo/");
  const footer = page.getByRole("contentinfo");
  const links = footer.getByRole("link");
  await expect(links).toHaveCount(destinations.length);
  await expect(footer.locator("address")).toContainText("9836 Hopkins Drive, MC 0505");
  await expect(footer).toContainText("Regents of the University of California");
  await expect(footer.locator("img")).toHaveCount(2);
  for (const mark of await footer.locator("img").all()) {
    await expect(mark).toHaveAttribute("src", /^\/TSCC-User-Guide\/img\/brand\/(sdsc-alt|ucsd)-logo\.svg$/);
    expect(await mark.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  }
  const icons = footer.locator("svg use");
  await expect(icons).toHaveCount(6);
  await expect.poll(() => icons.evaluateAll(nodes => nodes.every(node => node.getBBox().width > 0))).toBe(true);

  for (const theme of ["light", "dark"]) {
    if (theme === "dark") await page.getByRole("button", {name: /switch between dark and light mode/i}).first().press("Enter");
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await links.first().focus();
    for (const [index, [name, href]] of destinations.entries()) {
      if (index) await page.keyboard.press("Tab");
      const link = links.nth(index);
      await expect(link).toBeFocused();
      await expect(link).toHaveAccessibleName(name);
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toBeInViewport();
    }
    expect(await footer.evaluate(el => el.scrollWidth <= innerWidth)).toBe(true);
    await testInfo.attach(`footer-${theme}`, {body: await footer.screenshot(), contentType: "image/png"});
  }
  await page.emulateMedia({media: "print"});
  await expect(links).toHaveCount(0);
});
