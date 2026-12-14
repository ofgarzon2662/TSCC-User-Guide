import {mkdir, readFile, writeFile, rm} from "node:fs/promises";
import {resolveGuideLink} from "./guide-links.mjs";
import {createSlugger} from "@docusaurus/utils";
import {load} from "cheerio";
import {guideDocuments, sectionOutline} from "../src/guide-sections.mjs";

const format = text => text.replace(/\r\n/g, "\n");
const intro = format(await readFile("docs/index.mdx", "utf8"));
const introduction = /^---\n([\s\S]+?)\n---\n([\s\S]*)$/.exec(intro);
if (!introduction) throw new Error("The guide introduction needs Docusaurus front matter.");

const manifest = JSON.parse(await readFile("source-manifest.json", "utf8"));
const anchors = new Set(Object.values(manifest.guide_fragments));
await rm(".guide-build", {recursive: true, force: true});
await mkdir(".guide-build", {recursive: true});
for (const document of guideDocuments) {
  await assembleDocument(document);
}

async function assembleDocument(document) {
  const parts = [];
  const headings = [];
  const imports = ['import DocumentLink from "@site/src/components/DocumentLink";', 'import GuideCode from "@site/src/components/GuideCode";'];
  if (document.showContents) imports.push('import GuideContents from "@site/src/components/GuideContents";');
  for (const section of document.sections) {
    parts.push(await assembleSection(section, document, imports, headings));
  }
  const titleId = document.id === "index" ? "guide-title" : document.id;
  const front = ["---", `id: ${document.id}`, `title: ${JSON.stringify(document.title)}`, `slug: ${document.path}`, "hide_title: true", "hide_table_of_contents: true", "pagination_next: null", "pagination_prev: null", "---"].join("\n");
  const hero = document.id === "index" ? introduction[2].trim() :
    `<header className="guide-hero"><div className="guide-title-band"><h1 id="${titleId}">${document.title}</h1></div></header>`;
  const layout = document.showContents ? "guide-layout" : "guide-layout guide-layout--article";
  const output = [
    front, ...imports, hero, `<div className="${layout}" id="guide-contents">`,
    ...(document.showContents ? [`<GuideContents headings={${JSON.stringify(headings)}} />`] : []),
    '<div className="guide-reading">', ...parts, "</div>", "</div>",
  ].join("\n\n");
  await writeFile(`.guide-build/${document.id}.mdx`, output + "\n");
}

async function assembleSection({id, title, path}, document, imports, headings) {
  const isCore = document.id === "index";
  const outline = sectionOutline(id, isCore ? 2 : 1);
  if (isCore) headings.push({id, title, level: 2});
  const raw = format(await readFile(`docs/${id}.mdx`, "utf8"));
  const source = raw.replace(/^---\n[\s\S]*?\n---\n/, "");
  if (source === raw) throw new Error(`Missing source front matter for ${id}`);
  const aliases = new Map();
  let hardwareDiagramAlias;
  const slugger = createSlugger();

  const namespace = `guide-${id}-`;

  for (const declaration of source.match(/^import .*;\s*$/gm) ?? []) {
    const asset = /^import (tsccImage\d+) from "@site\/(static\/img\/tscc\/[A-Za-z0-9_-]+\.png)";/.exec(declaration.trim());
    if (asset) {
      if (asset[2] === "static/img/tscc/TSCC_Hardware-Specs1.png") {
        hardwareDiagramAlias = asset[1];
        imports.push('import HardwareDiagram from "@site/src/components/HardwareDiagram";');
        continue;
      }
      const name = `asset${imports.length}`;
      const png = await readFile(asset[2]);
      const width = png.readUInt32BE(16);
      const height = png.readUInt32BE(20);
      aliases.set(asset[1], {name, width, height});
      imports.push(`import ${name} from "@site/${asset[2]}";`);
    } else if (declaration.trim() !== 'import Link from "@docusaurus/Link";') {
      throw new Error(`Unexpected import in ${id}`);
    }
  }
  // The reviewed companion snapshots split this instruction at both inline boundaries.
  const joinedSource = source.replace(
    /^(When developing budgets for new research proposals, include these costs in the exclusions for)\n\n(<strong><a href=\{[^\n]+?\}>modified total direct costs \(MTDC\)<\/a><\/strong>)\n\n\.$/m,
    "<p>$1 $2.</p>",
  );
  const content = joinedSource.replace(/^import .*;\s*$/gm, "")
    .replace(/<img src=\{(tsccImage\d+)\}[^>]*\/>/g, (markup, alias) =>
      alias === hardwareDiagramAlias ? "<HardwareDiagram />" : markup,
    )
    .replace(/src=\{(tsccImage\d+)\}/g, (_, alias) => {
    const asset = aliases.get(alias);
    if (!asset) throw new Error(`Image import is missing in ${id}: ${alias}`);
    return `src={${asset.name}} width={${asset.width}} height={${asset.height}} loading="lazy" decoding="async"`;
  }).replace(/\bid=(?:"([A-Za-z0-9_-]+)"|\{"([A-Za-z0-9_-]+)"\})/g, (_, literal, expression) => {
    const old = literal ?? expression;
    const next = anchors.has(`${path}#${old}`) ? old : namespace + old;

    return `id="${next}"`;
  }).replace(/^(#{2,6})\s+(.+)$/gm, (_, depth, label) => {
    const plain = load(label, {xml: false}, false).text().replace(/[*`]/g, "");
    const old = slugger.slug(plain);
    if (!old) throw new Error(`Cannot generate a heading link in ${id}`);
    const next = namespace + old;

    const heading = outline.get(next);
    if (!heading) throw new Error(`Unmapped heading in ${id}: ${label}`);
    if (heading.body) return `<p id="${next}">{${JSON.stringify(heading.title)}}</p>`;
    return `${"#".repeat(heading.level)} ${label} {/* #${next} */}`;
  }).replace(/<Link to=\{("(?:[^"\\]|\\.)*")\}>([\s\S]*?)<\/Link>/g, (_, token, text) => {
    const {href, newTab} = resolveGuideLink(JSON.parse(token), {sourcePath: path, document, anchors});
    return newTab
      ? `<DocumentLink href="${href}">${text}</DocumentLink>`
      : `<a href="${href}">${text}</a>`;
  }).replace(/(<pre(?: [^>]*)?>)<code>(\{[^\n]*?\})<\/code><\/pre>/g, "$1<GuideCode>$2</GuideCode></pre>").trim();
  for (const item of outline.values()) {
    if (!item.body) headings.push({id: item.id, title: item.title, level: item.level});
  }
  const heading = isCore ? `## ${title} {/* #${id} */}\n\n` : "";
  return `<section className="guide-section" data-guide-section="${id}" aria-labelledby="${id}">\n\n${heading}${content}\n\n</section>`;
}
