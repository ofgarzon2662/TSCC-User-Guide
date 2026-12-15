import {createHash} from "node:crypto";
import {access, readFile, readdir} from "node:fs/promises";
import {join} from "node:path";
import {load} from "cheerio";
import {routes} from "./routes.mjs";
import {verifyReadingFlow, verifyProseSpacing} from "./reading-flow.mjs";
import {verifyCommandFlow} from "./command-flow.mjs";
import {formatScript} from "./script-format.mjs";
import {verifyTerminalSpacing} from "./terminal-spacing.mjs";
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

const credit = "Source on the SDSC website";
const lead = "Get access, prepare your data";
for (const removed of [credit, lead]) assert(!searchIndex.includes(removed), removed);

const sitemap = await readFile("build/sitemap.xml", "utf8");
const project = "TSCC-User-Guide";
for (const route of canonicalRoutes) {
  if (!sitemap.includes(`/${project}${route}</loc>`)) throw new Error(`Missing Pages URL for ${route}`);
}
const pages = new Map(await Promise.all(canonicalRoutes.map(async route => [
  route, load(await readFile(join("build", route, "index.html"), "utf8")),
])));
const sourceManifest = JSON.parse(await readFile("source-manifest.json", "utf8"));
// Pin the reviewed transcription of each original PNG, including spacing and row order.
const transcriptHashes = {
  "TSCC_CLIENT_12.png": "1835aa58b57e816f28706530ab7071e2bbc54dd354b635653e675247af777460",
  "tscc_client_21.png": "fb34bc7cb9609ff1d38934fc4517f407f59feb4280027710580e378fa72bb71a",
  "tscc_client_32.png": "eec869f718e2fcedd773d06257c744c4c3644317311a9c93821b88f35b240cf0",
  "tscc_client_4.png": "8c521b922da4208da4e53db56d92e56cdca203be549ee5ddf479b77cd9b0a716",
  "TSCC_Partition.png": "5cb8c2a55bd1aec76c5fdc5ca9f5bfb3f1b2d15b8fee09c0b40c9e48d7a098b0",
};
const sha256 = data => createHash("sha256").update(data).digest("hex");
for (const [filename, image] of Object.entries(sourceManifest.images)) {
  assert.equal(sha256(await readFile(join("static/img/tscc", filename))), image.sha256, filename);
}
const migratedIds = new Set();
for (const document of guideDocuments) {
  const $ = pages.get(document.path);
  const ids = $("main [id]").map((_, el) => $(el).attr("id")).get();
  assert.equal(ids.length, new Set(ids).size, `Duplicate ID on ${document.path}`);
  ids.forEach(id => migratedIds.add(id));
  assert.equal($("main h1").text(), document.title);
  assert.equal($(".guide-hero > :not(.guide-title-band)").length, 0, document.path);
  assert.equal($(".guide-hero + .guide-layout").length, 1, document.path);
  for (const removed of [credit, lead]) assert(!$("main").text().includes(removed), removed);
  assert(!($('meta[name="robots"]').attr("content") ?? "").includes("noindex"), document.path);
  for (const {id, path} of document.sections) {
    const section = $(`[data-guide-section="${id}"]`);
    assert.equal(section.length, 1, id);
    const expected = baseline.rendered[id];
    const text = selector => section.find(selector).map((_, el) => $(el).text()).get();
    assert(text("code").every(value => value.trim() && !value.includes("<code>")), `Empty or escaped code in ${id}`);
    assert(text(".command-line > code").every(value => !value.includes("\u00a0")), `Nonbreaking command space in ${id}`);
    if (["software", "allocations", "submit-jobs", "account"].includes(id)) {
      // The prose hash collapses whitespace. Compare every character of the
      // original commands independently, including the indented continuations.
      const source = await readFile(`docs/${id}.mdx`, "utf8");
      const blocks = [...source.matchAll(/<span className="command-line"[^>]*>(.*?)<\/span>/gs)];
      const commands = blocks.flatMap(([, block]) => [...block.matchAll(/<code>\{("(?:[^"\\]|\\.)*")\}<\/code>/g)]
        .map(([, literal]) => JSON.parse(literal).replaceAll("\u00a0", " ")));
      const reviewed = commands.map(line => id === "allocations" && line === " $ scontrol show partition" ? line.slice(1) : line);
      assert.deepEqual(text(".command-line > code, code.inline-command"), reviewed, `Command spacing in ${id}`);
    }
    assert.equal(section.find("p:empty, strong:empty").length, 0, `Empty text wrapper in ${id}`);
    const labels = id === "system" ? ["Node type"] : id === "software" ? Array(3).fill("Language") : [];
    assert.deepEqual(text("th:first-child > .guide-table-label"), labels, id);
    assert(text("th").every(value => value.trim()), "Empty table heading in " + id);
    // Compare all original cells and prose after verifying the added accessible names.
    section.find("th:first-child > .guide-table-label").remove();
    const cells = expected.tables.slice();
    if (id === "allocations") {
      assert.deepEqual(cells.slice(0, 6), [" GPU ", " Allocation factor ", "  ", "  ", " A40 ", " 10 "]);
      cells.splice(2, 2);
    }
    assert.deepEqual(text("th,td"), cells, `Table cells changed in ${id}`);
    const transcribed = id === "account" || id === "allocations";
    const images = section.find("img").map((_, el) => $(el).attr("alt")).get();
    assert.deepEqual(images, transcribed ? [] : expected.images, id);
    assert.equal(section.find("table").length, sourceManifest.pages[id].tables);
    for (const fragment of Object.values(baseline.legacy[path].fragments)) assert(ids.includes(fragment), fragment);
    const outline = [...sectionOutline(id, document.id === "index" ? 2 : 1).values()];
    const prose = section.clone();
    const reports = prose.find("figure.terminal-output");
    const originals = transcribed ? sourceManifest.pages[id].images : [];
    assert.deepEqual(reports.map((_, el) => $(el).attr("data-source")).get(), originals, id);
    assert.deepEqual(text("figure.terminal-output > figcaption"), transcribed ? expected.images : [], id);
    reports.each((index, el) => {
      const filename = originals[index];
      const sample = $(el).find('pre[tabindex="0"] > samp');
      assert.equal(sample.length, 1, filename);
      assert.equal(sha256(sample.text()), transcriptHashes[filename], filename);
      assert.equal($(el).text(), expected.images[index] + sample.text(), filename);
      // Only the partition image had leading spaces in the historical reader text.
      $(el).replaceWith(id === "allocations" ? " " : "");
    });
    verifyTerminalSpacing(id, prose, $);
    const scripts = prose.find("pre");
    const reviewedScripts = expected.scripts.map(script => formatScript(id, script));
    assert.deepEqual(scripts.map((_, el) => $(el).text()).get(), reviewedScripts, `Scripts changed in ${id}`);
    scripts.each((index, el) => {
      if (reviewedScripts[index] !== expected.scripts[index]) $(el).text(expected.scripts[index]);
    });
    // Check each repaired DOM boundary before reconstructing the original
    // reader text strictly in the copy used for the frozen prose hash.
    if (id === "account") {
      const balance = prose.find("#guide-account-cwos");
      assert.equal(balance.text(), "17996083");
      const paragraph = balance.parent("p");
      const amended = "For user_13, the report shows 0.049% of the 18005006 SUs allowed.";
      assert(paragraph.text().includes(amended));
      assert(paragraph.text().includes("each user has used during the reporting period."));
      assert(paragraph.text().includes("'Balance' represents the remaining SUs"));
      assert.deepEqual(paragraph.find("code").map((_, el) => $(el).text()).get(),
        ["user_8", "user_13", "user_13", "user_13", "user_13"]);
      paragraph.text(paragraph.text()
        .replace("during the reporting period", "up until now")
        .replace(amended, "In this case, user_13 has used 0.049% of the total 18005006 SUs available to him/her.")
        .replace("remaining SUs", "remainins SUs"));
    }
    if (id === "account" || id === "submit-jobs") {
      const account = id === "account";
      const lead = account ? "start and end see:" : "simply type:";
      const intro = prose.children("p").filter((_, el) => $(el).text().endsWith(lead));
      assert.equal(intro.length, 1, lead);
      const lines = account ? ["$ tscc_client -h", "and/or", "$ man sreport"] : ["$ top"];
      let current = intro;
      for (const line of lines) {
        current = current.next();
        assert.equal(current.text(), line);
        if (line === "and/or") assert(current.is("p"));
        else assert.equal(current.children("code").parent(".command-line").length, 1, line);
      }
      if (account) assert(current.next().is("#guide-account-find-accounts-by-description-substring-match"));
      else assert.equal(current.next("code").text(), "PID USER PR NI VIRT RES SHR S %CPU %MEM TIME+ COMMAND");
      intro.text(intro.text().slice(0, -1));
      current.after(account ? "." : ":");
    }
    if (id === "access" || id === "account") {
      const account = id === "account";
      const passage = account ? "Notice that you can either run" : "Note that in the previous line";
      const inline = prose.find("p").filter((_, el) => $(el).text().startsWith(passage)).children("code");
      const values = account ? ["tscc_client", "tscc_client.sh"] : ["~/.ssh/config", "Host tscc"];
      assert.deepEqual(inline.map((_, el) => $(el).text()).get(), values);
      if (account) assert.equal(text(".command-line > code").filter(v => v === "$ tscc_client -A <account>").length, 1);
      inline.slice(account ? 0 : 1).each((_, el) => {
        $(el).text(`${account ? "" : " "}<code>{"${$(el).text()}"}</code>`);
      });
    }
    if (id === "access") {
      const commands = prose.find(".command-line > code");
      const general = commands.filter((_, el) => $(el).text().includes("<your_username>"));
      const first = "$ ssh <your_username>@login.tscc.sdsc.edu";
      const second = "$ ssh -l <your_username> login.tscc.sdsc.edu";
      assert.equal(general.length, 1);
      assert.equal(general.text(), `${first}\n${second}`);
      assert.equal(commands.filter((_, el) => $(el).text() === "ssh <username>_cui@login-cui.tscc.sdsc.edu").length, 1);
      const linux = prose.find("#guide-access-linux-or-mac").nextUntil("#guide-access-windows");
      const config = linux.first().children("code");
      assert.equal(config.text(), "~/.ssh/config");
      const refs = linux.find(".inline-example");
      assert.deepEqual(refs.map((_, el) => $(el).text()).get(), ["(i.e., chmod 600 ~/.ssh/config).", "~/.ssh/%r@%h:%p."]);
      assert.deepEqual(refs.children("code").map((_, el) => $(el).text()).get(), ["chmod 600 ~/.ssh/config", "~/.ssh/%r@%h:%p"]);
      const socket = refs.first().parent("p").next("p");
      assert.equal(socket.find(".inline-example").length, 1);
      assert.deepEqual(socket.find("code").map((_, el) => $(el).text()).get(),
        ["ssh tscc", "~/.ssh/", "ControlPath", "~/.ssh/%r@%h:%p", "%r", "%h", "%p"]);
      assert.equal(socket.text(), "When you first run ssh tscc, OpenSSH creates a control socket in the ~/.ssh/ directory on your computer. " +
        "Leave the ControlPath value set to ~/.ssh/%r@%h:%p. " +
        "OpenSSH replaces %r with your TSCC username, %h with the remote hostname, and %p with the remote port number.");
      const sessions = socket.next("p");
      assert.equal(sessions.children("strong").text(), "MaxSessions");
      assert.equal(sessions.text(), "Later sessions can reuse the connection while it remains open. " +
        "The server’s MaxSessions setting limits the number of simultaneous sessions per connection. The OpenSSH default is 10.");
      const connect = linux.find(".command-line > code");
      assert.equal(connect.text(), "$ ssh tscc");
      // Restore the verified UX-13 passage only in the frozen comparison copy.
      config.text(" ~/.ssh/config");
      refs.first().text("(i.e.: chmod 600 ~/.ssh/config) .");
      socket.text(" With that configuration, the first connection to login.tscc.sdsc.edu will create a control socket in the directory " +
        "~ /.ssh/%r@%h:%p; then any subsequent connections, up to 10 by default as set by MaxSessions on the SSH server, " +
        "will re-use that control path automatically as multiplexed sessions. ");
      sessions.remove();
      connect.text(" $ ssh tscc ");
      general.text(` ${first.replace("@", "@ ")} ${second} `);
    }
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
    verifyReadingFlow(id, prose, $);
    verifyCommandFlow(id, prose, $);
    // Only the comparison copy includes the imported source credit.
    const normalized = verifyProseSpacing(id, (prose.text() + credit).replace(/\s+/g, " ").trim());
    assert.equal(sha256(normalized), expected.proseSha256, `Reader text changed in ${id}`);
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
console.log("Verified four canonical documents, search, tables, scripts, terminal output, images and migrated bookmarks.");
