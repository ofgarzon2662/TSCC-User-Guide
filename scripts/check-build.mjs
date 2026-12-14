import {createHash} from "node:crypto";
import {access, readFile, readdir} from "node:fs/promises";
import {join} from "node:path";
import {load} from "cheerio";
import {routes} from "./routes.mjs";
import assert from "node:assert/strict";
import baseline from "./fixtures/guide-baseline.json" with {type: "json"};
import siteConfig from "../docusaurus.config.mjs";
import {guideDocuments, sectionOutline} from "../src/guide-sections.mjs";

const canonicalRoutes = routes;

const builtRoutes = new Set();
async function findRoutes(directory, prefix = "/") {
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    if (entry.isDirectory()) {
      await findRoutes(join(directory, entry.name), `${prefix}${entry.name}/`);
    } else if (entry.name === "index.html") {
      builtRoutes.add(prefix);
    }
  }
}

await findRoutes("build");
for (const route of routes) {
  if (!builtRoutes.delete(route)) throw new Error(`Missing documentation route: ${route}`);
}
if (builtRoutes.size) throw new Error(`Add new public routes to the test inventory: ${[...builtRoutes].join(", ")}`);

const searchIndexes = (await readdir("build")).filter(name => /^search-index-[a-f0-9]+\.json$/.test(name));
if (searchIndexes.length !== 1) throw new Error("Expected one filename-hashed local search index.");
const searchIndex = await readFile(join("build", searchIndexes[0]), "utf8");
if (!searchIndex.includes("open-ondemand") || !searchIndex.includes("submit-jobs")) {
  throw new Error("The continuous guide sections are missing from the search index.");
}

const sitemap = await readFile("build/sitemap.xml", "utf8");
const project = "TSCC-User-Guide";
for (const route of canonicalRoutes) {
  if (!sitemap.includes(`/${project}${route}</loc>`)) throw new Error(`Missing Pages URL for ${route}`);
}
const pages = new Map(await Promise.all(canonicalRoutes.map(async route => [
  route, load(await readFile(join("build", route, "index.html"), "utf8")),
])));
const sourceManifest = JSON.parse(await readFile("source-manifest.json", "utf8"));
const migratedIds = new Set();
for (const document of guideDocuments) {
  const $ = pages.get(document.path);
  const ids = $("main [id]").map((_, el) => $(el).attr("id")).get();
  assert.equal(ids.length, new Set(ids).size, `Duplicate ID on ${document.path}`);
  ids.forEach(id => migratedIds.add(id));
  assert.equal($("main h1").text(), document.title);
  assert(!($('meta[name="robots"]').attr("content") ?? "").includes("noindex"), document.path);
  for (const {id, path} of document.sections) {
    const section = $(`[data-guide-section="${id}"]`);
    assert.equal(section.length, 1, id);
    const expected = baseline.rendered[id];
    const text = selector => section.find(selector).map((_, el) => $(el).text()).get();
    assert.deepEqual(text("pre"), expected.scripts, `Scripts changed in ${id}`);
    assert.deepEqual(text("th,td"), expected.tables, `Table cells changed in ${id}`);
    assert.deepEqual(section.find("img").map((_, el) => $(el).attr("alt")).get(), expected.images);
    assert.equal(section.find("table").length, sourceManifest.pages[id].tables);
    for (const fragment of Object.values(baseline.legacy[path].fragments)) assert(ids.includes(fragment), fragment);
    const outline = [...sectionOutline(id, document.id === "index" ? 2 : 1).values()];
    const prose = section.clone();
    prose.find("h2,h3,h4,h5,h6").remove();
    for (const heading of outline.filter(h => h.body)) prose.find(`[id="${heading.id}"]`).remove();
    if (["condo", "hotel", "nist-800-171"].includes(id)) {
      const lead = "When developing budgets for new research proposals, include these costs in the exclusions for";
      const label = "modified total direct costs (MTDC)";
      const href = "https://blink.ucsd.edu/research/sra/preparing-proposals/budgets/indirect.html#Modified-Total-Direct-Costs-(MT";
      const link = prose.find("p > strong > a").filter((_, el) => $(el).text() === label);
      assert.equal(link.length, 1, id);
      assert.equal(link.attr("href"), href, id);
      const paragraph = link.closest("p");
      assert.equal(paragraph.text().replace(/\s+/g, " ").trim(), `${lead} ${label}.`, id);
      // The historical text hash concatenated the old paragraph and anchor without a space.
      // Restore only that boundary in the verification copy after checking the corrected DOM.
      paragraph.text(`${lead}${label}.`);
    }
    const normalized = prose.text().replace(/\s+/g, " ").trim();
    assert.equal(createHash("sha256").update(normalized).digest("hex"), expected.proseSha256, `Reader text changed in ${id}`);
    const headings = outline.filter(h => !h.body);
    const actual = section.find("h2,h3,h4,h5,h6").map((_, el) => [[$(el).attr("id"), Number(el.name.slice(1))]]).get();
    const top = document.id === "index" ? [[id, 2]] : [];
    assert.deepEqual(actual, [...top, ...headings.map(h => [h.id, h.level])], `Outline mismatch in ${id}`);
  }
}
for (const id of baseline.rootIds) assert(migratedIds.has(id), `Missing published target: ${id}`);

const base = `/${project}/`;
const origin = siteConfig.url;
const checkedFiles = new Set();
for (const [route, $] of pages) {
  const canonical = new URL(base + route.slice(1), origin).href;
  assert.deepEqual($('link[rel="canonical"]').map((_, el) => el.attribs.href).get(), [canonical]);
  for (const tag of $("a[href], link[href], img[src], script[src]").toArray()) {
    const ref = tag.attribs.href ?? tag.attribs.src;
    const target = new URL(ref, `${origin}${base}${route.slice(1)}`);
    if (tag.name === "script" && target.origin !== origin) {
      throw new Error(`Unexpected external script from ${route}: ${ref}`);
    }
    if (target.origin !== origin) continue;
    assert(target.pathname.startsWith(base), `Reference outside the canonical project from ${route}: ${ref}`);
    const relative = `/${target.pathname.slice(base.length)}`;
    const targetPage = pages.get(relative);
    if (targetPage) {
      if (target.hash && !targetPage("[id]").toArray().some(el => el.attribs.id === decodeURIComponent(target.hash.slice(1)))) {
        throw new Error(`Unresolved local fragment from ${route}: ${ref}`);
      }
    } else if (relative !== "/404.html" && !checkedFiles.has(relative)) {
      checkedFiles.add(relative);
      try {
        await access(join("build", relative));
      } catch {
        throw new Error(`Unresolved local link or asset from ${route}: ${ref}`);
      }
    }
  }
}
console.log("Verified four canonical documents, search, original tables, scripts, images and migrated bookmarks.");
