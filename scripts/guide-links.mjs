import {guideDocuments, guideSections} from "../src/guide-sections.mjs";

// A repeated source fragment (for example narrow-wysiwyg-1) is meaningful only
// with its old topic path. The combined guide also had globally unique root IDs.
export function resolveGuideLink(link, {sourcePath, document, anchors}) {
  const [rawPath, fragment] = link.split("#");
  const path = rawPath || sourcePath;
  let section = guideSections.find(item => item.path === path);
  if (path === "/" && fragment) {
    section = guideSections.find(item => item.id === fragment
      || fragment.startsWith(`guide-${item.id}-`) || anchors.has(`${item.path}#${fragment}`));
  }
  if (!section && path !== "/") throw new Error(`Unmapped guide link: ${link}`);
  const owner = section ? guideDocuments.find(doc => doc.sections.includes(section)) : guideDocuments[0];
  let id = fragment ?? section?.id ?? "guide-title";
  if (section && fragment && path !== "/" && fragment !== section.id
    && !fragment.startsWith(`guide-${section.id}-`) && !anchors.has(`${path}#${fragment}`)) {
    id = `guide-${section.id}-${fragment}`;
  }
  if (owner === document) return {href: `#${id}`, newTab: false};
  const hash = id === owner.id || id === "guide-title" ? "" : `#${id}`;
  return {href: `/TSCC-User-Guide${owner.path}${hash}`, newTab: true};
}
