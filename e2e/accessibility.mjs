import {expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

export async function expectAccessible(page, testInfo, state = "page") {
  const {violations, incomplete} = await new AxeBuilder({page})
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  await testInfo.attach(`axe-${state}`, {
    body: JSON.stringify({violations, incomplete}, null, 2),
    contentType: "application/json",
  });
  expect(violations.map(({id, nodes}) => ({id, targets: nodes.map(node => node.target)}))).toEqual([]);
}
