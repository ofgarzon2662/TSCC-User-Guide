import {test, expect} from "@playwright/test";

function inspectReadingFlow(article) {
  const issues = [];
  // An individual table cell can legitimately be empty. A whole row cannot.
  for (const block of article.querySelectorAll("p,li,tr,h2,h3,h4,h5,h6,figcaption")) {
    if (block.closest("pre")) continue;
    const text = block.textContent.trim();
    if ((!text && !block.querySelector("img,svg")) || /^[.,:;!?)](?!\.\.)/.test(text)) {
      issues.push("Empty or detached: " + block.outerHTML.slice(0, 90));
    }
  }
  for (const code of article.querySelectorAll("code")) {
    if (code.closest("pre,.command-line")) continue;
    if (!code.textContent.trim() || code.textContent !== code.textContent.trim() || /<\/?code>/.test(code.textContent)) {
      issues.push("Unexpected inline code: " + code.textContent.slice(0, 60));
    }
  }

  // Compare the two glyphs across an inline boundary. A period can be on
  // its own line even when the underlying text looks correct.
  const range = document.createRange();
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
  let before;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest("pre, svg, [aria-hidden=true], .sr-only")) continue;
    const word = node.data.trim();
    if (!word) continue;
    if (/^[.,:;!?)]/.test(word) && !word.startsWith("...") && before) {
      const parent = node.parentElement.closest("p,li,td,th,figcaption,h2,h3,h4,h5,h6");
      if (parent?.contains(before)) {
        const start = node.data.indexOf(word);
        const end = before.data.trimEnd().length;
        range.setStart(before, end - 1);
        range.setEnd(before, end);
        const prev = range.getBoundingClientRect();
        range.setStart(node, start);
        range.setEnd(node, start + 1);
        const mark = range.getBoundingClientRect();
        if (prev.height && mark.height && mark.top >= prev.bottom - 1) {
          issues.push(before.data.slice(-36) + " | " + word.slice(0, 24));
        }
      }
    }
    before = node;
  }
  return issues;
}

test("article spacing and punctuation survive wrapping in both themes", async ({page, isMobile}) => {
  // Exercise the observed breakpoints for the storage path and program links.
  const widths = isMobile ? [320, 365, 480] : [768, 1280];
  for (const route of [".", "condo/", "hotel/", "nist-800-171/"]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    for (const theme of ["light", "dark"]) {
      const html = page.locator("html");
      if (await html.getAttribute("data-theme") !== theme) {
        await page.getByRole("button", {name: /switch between dark and light mode/i}).first().click();
      }
      await expect(html).toHaveAttribute("data-theme", theme);
      for (const width of widths) {
        await page.setViewportSize({width, height: 800});
        const issues = await page.locator(".guide-reading").evaluate(inspectReadingFlow);
        expect(issues, `${route} at ${width}px in ${theme}`).toEqual([]);
        expect(await html.evaluate(el => el.scrollWidth <= innerWidth)).toBe(true);
      }
    }
  }
});
