import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile} from "node:fs/promises";
import test from "node:test";
import baseline from "./fixtures/guide-baseline.json" with {type: "json"};
import {guideDocuments, sectionOutline} from "../src/guide-sections.mjs";

test("Four unique documents own every reviewed topic and heading", () => {
  assert.deepEqual(guideDocuments.map(doc => doc.path), ["/", "/condo/", "/hotel/", "/nist-800-171/"]);
  const seen = new Set();
  for (const doc of guideDocuments) {
    for (const section of doc.sections) {
      assert(!seen.has(section.id));
      seen.add(section.id);
      const outline = sectionOutline(section.id, doc.id === "index" ? 2 : 1);
      const old = baseline.legacy[section.path].fragments;
      for (const heading of outline.values()) {
        if (heading.group) {
          assert.equal(section.id, "access");
          assert([...outline.values()].some(child => child.parent === heading.id));
        } else {
          assert(Object.values(old).includes(heading.id), heading.id);
        }
      }
    }
  }
  assert.equal(seen.size, 13);
  const hotel = baseline.legacy["/hotel/"].fragments["narrow-wysiwyg-1"];
  const condo = baseline.legacy["/condo/"].fragments["narrow-wysiwyg-1"];
  assert.notEqual(hotel, condo);
});

test("Reviewed content matches the pinned blocks including literal code whitespace", async () => {
  for (const [section, blocks] of Object.entries(baseline.sources)) {
    const sourceText = (await readFile(`docs/${section}.mdx`, "utf8")).replaceAll("\r\n", "\n");
    if (section === "index") {
      // UX-15 retires the promotional lead and shortcuts. Pin the full
      // replacement title, keeping all imported block hashes unchanged.
      assert.equal(sourceText.trim(), `---
id: index
title: TSCC User Guide
slug: /
description: A searchable guide to cluster access, storage, software, Slurm jobs, and TSCC programs.
hide_title: true
hide_table_of_contents: true
---

<header className="guide-hero">
  <div className="guide-title-band">
    <p className="guide-context">Triton Shared Computing Cluster</p>
    <h1 id="guide-title">TSCC User Guide</h1>
  </div>
</header>`);
      continue;
    }
    const lines = sourceText.split("\n");
    let end = 0;
    for (const block of blocks) {
      assert(lines.slice(end, block.first - 1).every(line => !line.trim()), section);
      const source = lines.slice(block.first - 1, block.last).join("\n")
        .replace(/<span className="command-line" tabIndex=\{0\}>(.*?)<\/span>/gs, "$1")
        .replace(/<code>\{("(?:[^"\\]|\\.)*")\}<\/code>/g, (_, literal) => JSON.parse(literal));
      assert.equal(createHash("sha256").update(source).digest("hex"), block.sha256, `${section}:${block.first}`);
      end = block.last;
    }
    assert(lines.slice(end).every(line => !line.trim()), section);
  }
});
test("Cross-page and fragment-only references resolve against their owning topic", async () => {
  const {resolveGuideLink} = await import("./guide-links.mjs");
  const manifest = JSON.parse(await readFile("source-manifest.json", "utf8"));
  const anchors = new Set(Object.values(manifest.guide_fragments));
  const options = {sourcePath: "/system/", document: guideDocuments[0], anchors};
  for (const [link, href, newTab] of [
    ["/hotel/#join-the-hotel-program", "/TSCC-User-Guide/hotel/#guide-hotel-join-the-hotel-program", true],
    ["/#guide-hotel-join-the-hotel-program", "/TSCC-User-Guide/hotel/#guide-hotel-join-the-hotel-program", true],
    ["#technical-summary", "#guide-system-technical-summary", false],
    ["/condo/#narrow-wysiwyg-1", "/TSCC-User-Guide/condo/#guide-condo-narrow-wysiwyg-1", true],
    ["/hotel/#narrow-wysiwyg-1", "/TSCC-User-Guide/hotel/#guide-hotel-narrow-wysiwyg-1", true],
  ]) assert.deepEqual(resolveGuideLink(link, options), {href, newTab});
});

test("Both Pages publication steps require the renamed repository and protected release context", async () => {
  const workflow = await readFile(".github/workflows/ci.yml", "utf8");
  const guards = [...workflow.matchAll(/^\s*if: (.*PAGES_RELEASE_READY.*)$/gm)].map(match => match[1]);
  assert.equal(guards.length, 2);
  for (const guard of guards) {
    const conditions = guard.split(" && ");
    for (const condition of ["github.event.repository.name == 'TSCC-User-Guide'", "vars.PAGES_RELEASE_READY == 'true'",
      "github.event_name != 'pull_request'", "github.ref == 'refs/heads/main'"]) assert(conditions.includes(condition));
    assert(!guard.includes("||"));
  }
});
