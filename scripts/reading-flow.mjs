import assert from "node:assert/strict";

// Exact prose contexts keep repairs out of scripts, tables and command output.
const spacing = {
  access: [["I f you type 2 and then hit enter", "If you type 2 and then hit enter"]],
  software: [
    ["TSCCCPU nodes have GNU", "TSCC CPU nodes have GNU"],
    ["TSCCGPU nodes have GNU", "TSCC GPU nodes have GNU"],
  ],
  storage: [[
    "20GB/second\u00a0<span><span>.</span>\u00a0</span>If your job",
    "20GB/second<span><span>.</span></span> If your job",
  ]],
  allocations: [
    ["1024 GB in TSCC\u00a0. The SUs", "1024 GB in TSCC. The SUs"],
    [".6SUs in minutes", ".6 SUs in minutes"],
  ],
  "submit-jobs": [[
    '" sacctmgr show assoc user=$USER format=account,user "',
    '"sacctmgr show assoc user=$USER format=account,user"',
  ]],
};

export function verifyProseSpacing(id, normalized) {
  // The original storage passage wraps its period in two plain spans.
  const rendered = text => text.replace(/<\/?span>/g, "").replaceAll("\u00a0", " ");
  for (const [original, corrected] of spacing[id] ?? []) {
    const expected = rendered(corrected);
    assert(normalized.includes(expected), `Missing spacing repair in ${id}: ${expected}`);
    normalized = normalized.replace(expected, () => rendered(original));
  }
  return normalized;
}

// Each passage alternates prose fragments with isolated inline elements.
// Keep the original text and markup, joining only these reviewed boundaries.
const passages = {
  allocations: {
    first: "On a supercomputer cluster, partitions",
    last: "refers to the specific resources assigned",
    inline: ["strong:partition", "strong:allocation"],
  },
  account: {
    first: "Please note that the default start date",
    last: "to include dates prior to the reset",
    inline: ["strong:September 23, 2024,", "strong:CONDO", "strong:HOTEL", "code:-s YYYY-MM-DD", "code:tscc_client.sh"],
  },
  "submit-jobs": {
    first: "The",
    last: "(NVIDIA System Management Interface) command",
    inline: ["code:nvidia-smi"],
  },
};

export function repairReadingFlow(id, source) {
  for (const [original, corrected] of spacing[id] ?? []) {
    source = source.replace(original, () => corrected);
  }
  const passage = passages[id];
  if (!passage) return source;
  const blocks = source.split("\n\n");
  const end = blocks.findIndex(block => block.startsWith(passage.last));
  const start = end - 2 * passage.inline.length;
  assert(blocks[start]?.startsWith(passage.first), `Unexpected paragraph boundaries in ${id}`);
  const paragraph = blocks.slice(start, end + 1).join(" ")
    .replace("<strong>\u00a0September 23, 2024,\u00a0</strong>", "<strong>September 23, 2024,</strong>");
  blocks.splice(start, end - start + 1, `<p>${paragraph}</p>`);
  const joined = blocks.join("\n\n");
  if (id !== "allocations") return joined;
  return joined.replace(/^(<strong>(?:Core Charge|Memory requested|A100 GPU Charge)<\/strong>)\n\n(: .+)$/gm, "<p>$1$2</p>");
}

export function verifyReadingFlow(id, prose, $) {
  const passage = passages[id];
  if (!passage) return;
  const paragraph = prose.children("p").filter((_, el) => $(el).text().includes(passage.last));
  assert.equal(paragraph.length, 1, id);
  assert(paragraph.text().startsWith(passage.first + " "), id);
  const inline = paragraph.children("strong, code");
  assert.deepEqual(inline.map((_, el) => `${el.name}:${$(el).text()}`).get(), passage.inline, id);
  inline.each((index, el) => {
    assert(el.prev?.data?.endsWith(" ") && el.next?.data?.startsWith(" "), `Missing spaces around ${$(el).text()}`);
    // Undo only the inserted spaces in the fingerprint copy. The original
    // date already had one space on either side inside the strong element.
    if (id === "account" && index === 0) return;
    el.prev.data = el.prev.data.slice(0, -1);
    el.next.data = el.next.data.slice(1);
  });
  if (id === "allocations") {
    const labels = ["Core Charge", "Memory requested", "A100 GPU Charge"];
    const hotel = prose.children("p").filter((_, el) => $(el).text() === "Given the formula, plug in the values:").last();
    const charges = hotel.nextAll().slice(0, 3);
    assert.equal(charges.filter("p").length, 3);
    assert.deepEqual(charges.map((_, el) => $(el).children("strong").text()).get(), labels);
    charges.each((i, el) => assert($(el).text().startsWith(labels[i] + ": "), labels[i]));
  }
}
