import {mkdir, readFile, writeFile, rm} from "node:fs/promises";
import {basename} from "node:path";
import {resolveGuideLink} from "./guide-links.mjs";
import {repairReadingFlow} from "./reading-flow.mjs";
import {repairCommandFlow} from "./command-flow.mjs";
import {formatScript} from "./script-format.mjs";
import {repairTerminalSpacing} from "./terminal-spacing.mjs";
import {createSlugger} from "@docusaurus/utils";
import {load} from "cheerio";
import {guideDocuments, sectionOutline} from "../src/guide-sections.mjs";

const format = text => text.replace(/\r\n/g, "\n");
const commandLine = text => `<span className="command-line" tabIndex={0}><code>{${JSON.stringify(text)}}</code></span>`;

// The captured editor used nonbreaking spaces for paragraph padding. Keep
// normal word boundaries but let the browser collapse edge and doubled spaces.
// Never apply prose rules to literal examples or to table cells.
function cleanProseSpaces(source) {
  return source.replace(/^(?!.*<img )(?:<p>|<ul>|<ol>|Sum these charges:).*$/gm, line =>
    line.replace(/<code\b.*?<\/code>|<span className="command-line".*?<\/span>|[ \u00a0]+/g, (token, offset) => {
      if (token.startsWith("<") || !token.includes("\u00a0")) return token;
      const atEdge = /<(p|li)>$/.test(line.slice(0, offset)) || /^<\/(p|li|span)>/.test(line.slice(offset + token.length));
      if (atEdge) return '{" "}';
      // A long inline path can start on a new line with its punctuation.
      return token.length > 1 || line.startsWith("<code", offset + token.length) ? " " : token;
    }));
}
const terminalImages = new Set([
  "TSCC_CLIENT_12.png", "tscc_client_21.png", "tscc_client_32.png", "tscc_client_4.png", "TSCC_Partition.png",
]);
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
  let source = raw.replace(/^---\n[\s\S]*?\n---\n/, "");
  if (source === raw) throw new Error(`Missing source front matter for ${id}`);
  // The importer appends one credit per topic. Keep the archival MDX and
  // provenance manifest intact, and exclude only that exact trailing link.
  const key = isCore ? "guide" : id === "nist-800-171" ? "nist" : id;
  const credit = "\n\n[Source on the SDSC website](" + manifest.sources[key].url + ")";
  source = source.trimEnd();
  if (source.endsWith(credit)) source = source.slice(0, -credit.length);
  if (id === "system" || id === "software") {
    const label = id === "system" ? "Node type" : "Language";
    source = source.replace(/(<tbody><tr><th scope=\{"col"\}>)(\s+)(<\/th>)/g,
      '$1<span className="guide-table-label">' + label + '</span>$2$3');
  }
  source = repairReadingFlow(id, source);
  if (id === "allocations") {
    // The imported GPU allocation table had a two-cell spacer below its header.
    source = source.replace("<tr><td>  </td><td>  </td></tr>", "");
  }
  // Keep the captured MDX intact. Only remove the known empty import
  // fragments and Markdown delimiters that exposed literal JSX to readers.
  if (["software", "submit-jobs", "account"].includes(id)) {
    source = source.replaceAll('<p><code>{""}</code></p>', "")
      .replaceAll('<strong><code>{""}</code></strong>', "")
      .replaceAll('<code>{""}</code>', "");
  }
  source = source.replace(/` ?(<code>\{"(?:Host tscc|tscc_client(?:\.sh)?)"\}<\/code>)`/g, "$1")
    .replace(/<span className="command-line" tabIndex=\{0\}>.*?<\/span>/g,
      example => example.replace(/<code>.*?<\/code>/g, code => code.replaceAll("\u00a0", " ")));
  // Match the complete examples so the other occurrence of tscc_client -h,
  // the sample output, and the ellipses in other passages stay unchanged.
  if (id === "account") {
    const examples = [commandLine("$ tscc_client -h"), "and/or", commandLine("$ man sreport")].join("\n\n");
    source = source.replace(`start and end see\n\n${examples}\n\n.`, `start and end see:\n\n${examples}`);
    source = source.replace(/^<p>The 'Account\/User' column .*?<\/p>$/m, paragraph => paragraph
      .replace("up until now", "during the reporting period")
      .replace("In this case, `user_13` has used 0.049% of the total 18005006 SUs available to him/her.",
        "For `user_13`, the report shows 0.049% of the 18005006 SUs allowed.")
      .replace("remainins", "remaining"));
  }
  if (id === "submit-jobs") {
    const top = commandLine("$ top");
    source = source.replace(`simply type\n\n${top}\n\n:`, `simply type:\n\n${top}`);
  }
  if (id === "access") {
    // Repair the imported whitespace only inside the general-use SSH pair.
    source = source.replace(/<code>\{(" *\$ ssh <your_username>@[^"]*")\}<\/code>/, (_, literal) => {
      const commands = JSON.parse(literal).trim().replace(/@\s+/, "@").replace(/\s+(?=\$ ssh -l )/, "\n");
      return `<code>{${JSON.stringify(commands)}}</code>`;
    });
    // Keep the reviewed socket explanation separate from the original import.
    const socketGuide = format(await readFile("docs/partials/ssh-control-path.mdx", "utf8")).trim();
    source = source.replace(/^### Linux or Mac:\n[\s\S]*?(?=^### Windows:)/m, passage => passage
      .replace('<code>{" ~/.ssh/config"}</code>', '<code>{"~/.ssh/config"}</code>')
      .replace(`(i.e.: ${commandLine("chmod 600 ~/.ssh/config")}) .`,
        '<span className="inline-example">(i.e., <code>{"chmod 600 ~/.ssh/config"}</code>).</span>')
      .replace(/ With that configuration, the first connection to login\.tscc\.sdsc\.edu will create a control socket .*?as multiplexed sessions\.\s*<\/p>/,
        () => "</p>\n\n" + socketGuide)
      .replace(/<code>\{" +\$ ssh tscc(?:\\[nt])+"\}<\/code>/, '<code>{"$ ssh tscc"}</code>'));
  }
  source = repairCommandFlow(id, source);
  // Format original script blocks before terminal output is assembled.
  source = source.replace(/(<pre(?: [^>]*)?><code>)\{("(?:[^"\\]|\\.)*")\}<\/code><\/pre>/g,
    (_, opening, literal) => `${opening}{${JSON.stringify(formatScript(id, JSON.parse(literal)))}}</code></pre>`);
  source = repairTerminalSpacing(id, source);
  source = cleanProseSpaces(source);
  const aliases = new Map();
  const reports = new Map();
  let hardwareDiagramAlias;
  const slugger = createSlugger();
  const renderedGroups = new Set();

  const namespace = `guide-${id}-`;

  for (const declaration of source.match(/^import .*;\s*$/gm) ?? []) {
    const asset = /^import (tsccImage\d+) from "@site\/(static\/img\/tscc\/[A-Za-z0-9_-]+\.png)";/.exec(declaration.trim());
    if (asset) {
      const filename = basename(asset[2]);
      if (terminalImages.has(filename)) {
        const transcript = await readFile(`docs/terminal/${basename(filename, ".png")}.txt`, "utf8");
        reports.set(asset[1], {filename, text: format(transcript).replace(/\n$/, "")});
        continue;
      }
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
    // Replace the complete image block, including optional imported paragraph wrappers.
    .replace(/^(?:<p>[^\S\n]*)?<img src=\{(tsccImage\d+)\} alt=\{("[^\n]*?")\} \/>(?:<br \/>)?(?:<\/p>)?$/gm, (markup, alias, alt) => {
      const report = reports.get(alias);
      if (!report) return markup;
      return `<figure className="code-example terminal-output" data-source="${report.filename}"><figcaption>{${alt}}</figcaption><pre tabIndex={0}><samp>{${JSON.stringify(report.text)}}</samp></pre></figure>`;
    })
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
    const line = `${"#".repeat(heading.level)} ${label} {/* #${next} */}`;
    const parent = outline.get(heading.parent);
    if (!parent?.group || renderedGroups.has(parent.id)) return line;
    renderedGroups.add(parent.id);
    return `${"#".repeat(parent.level)} ${parent.title} {/* #${parent.id} */}\n\n${line}`;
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
