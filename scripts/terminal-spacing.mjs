import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

// The import wrapped individual output rows in paragraphs, or separated
// them with breaks. Only group complete rows in these reviewed sections.
const counts = {allocations: 2, "submit-jobs": 15, account: 1};
const code = /<code>\{("(?:[^"\\]|\\.)*")\}<\/code>/g;
const row = line => /^<p>CODE(?:<br \/>CODE)*<\/p>$/.test(line?.replace(code, "CODE"));

function examples(id, source) {
  const groups = [];
  const blocks = source.split(/\n{2,}/);
  for (let i = 0; i < blocks.length; i++) {
    const start = i;
    if (id === "allocations" && /^<p>\s+Account\s+User<\/p>$/.test(blocks[i])) {
      const rows = blocks.slice(i, i + 3).map(line => line.slice(3, -4));
      groups.push({original: blocks.slice(i, i + 3).join("\n\n"), rows});
      i += 2;
      continue;
    }
    if (id === "submit-jobs" && blocks[i].startsWith('<code>{"PID USER ')) {
      while (blocks[i + 1] === "<br />" && blocks[i + 2]?.startsWith("<code>")) i += 2;
    } else {
      if (!row(blocks[i])) continue;
      while (row(blocks[i + 1])) i++;
    }
    const original = blocks.slice(start, i + 1).join("\n\n");
    const rows = Array.from(original.matchAll(code), match => JSON.parse(match[1]));
    if (rows.length > 1 || rows[0]?.includes("\n")) groups.push({original, rows});
  }
  assert.equal(groups.length, counts[id], `Review terminal group boundaries in ${id}`);
  return groups;
}

const display = rows => rows.join("\n").replaceAll("\u00a0", " ");

export function repairTerminalSpacing(id, source) {
  if (!counts[id]) return source;
  for (const {original, rows} of examples(id, source)) {
    const tag = /^(#!|srun )/.test(rows[0]) ? "code" : "samp";
    const text = display(rows);
    source = source.replace(original, () =>
      `<pre data-terminal-lines="${text.split("\n").length}" tabIndex={0}><${tag}>{${JSON.stringify(text)}}</${tag}></pre>`);
  }
  return source;
}

export function verifyTerminalSpacing(id, prose, $) {
  if (!counts[id]) return;
  const raw = readFileSync(`docs/${id}.mdx`, "utf8").replaceAll("\r\n", "\n");
  const expected = examples(id, raw);
  const blocks = prose.find('pre[data-terminal-lines][tabindex="0"]');
  assert.equal(blocks.length, expected.length, id);
  blocks.each((index, el) => {
    const {rows} = expected[index];
    assert.equal($(el).text(), display(rows), `Terminal rows in ${id} at index ${index}`);
    // The historical reader hash concatenated adjacent rows without a
    // separator. Restore that boundary in the verification copy only.
    $(el).replaceWith(rows.map(line => $("<code>").text(line)[0]));
  });
}
