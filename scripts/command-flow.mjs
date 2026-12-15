import assert from "node:assert/strict";

const inlineCommands = {
  software: ["module spider <package name>", "module spider gcc/11.2.0"],
  "submit-jobs": ["$ sacctmgr show assoc"],
};
const cui = "ssh <username>_cui@login-cui.tscc.sdsc.edu";
const partition = "$ scontrol show partition";
const block = value => `<span className="command-line" tabIndex={0}><code>{${JSON.stringify(value)}}</code></span>`;

export function repairCommandFlow(id, source) {
  // These three references belong within a sentence. Keep the shell text
  // identifiable for the verbatim comparison with the imported commands.
  for (const value of inlineCommands[id] ?? []) {
    source = source.replace(block(value), `<code className="inline-command">{${JSON.stringify(value)}}</code>`);
  }
  if (["access", "account", "slurm"].includes(id)) {
    source = source.replace(/^<br \/>\n\n(?=##)/gm, "");
  }
  if (id === "access") {
    source = source
      .replace("must agree<br />to comply", "must agree to comply")
      .replace(/<code>\{" +login\.tscc\.sdsc\.edu(?:\\[tn])+"\}<\/code>/, '<code>{"login.tscc.sdsc.edu"}</code>')
      .replace(`CUI login node: ${block(cui)}. Authentication`,
        `CUI login node:</p>\n\n<p>${block(cui)}</p>\n\n<p>Authentication`);
  } else if (id === "allocations") {
    source = source.replace(block(" " + partition), block(partition))
      .replace("<p><br /><strong>Example using Job Charge:", "<p><strong>Example using Job Charge:");
  } else if (id === "software") {
    // Keep the breaks between the compiler command's continuation lines.
    source = source.replace('</code><br />\u00a0</span></p>', '</code></span></p>')
      .replace('</span><br />\u00a0</p>', '</span></p>');
  } else if (id === "submit-jobs") {
    source = source.replaceAll("<p><br />", "<p>")
      .replace("SQUEUE_FORMAT2\n\n<br />\n\n", "SQUEUE_FORMAT2\n\n");
  }
  return source;
}

// Check the rendered structure before restoring the old text boundaries
// in the detached copy that feeds the original reader-text fingerprint.
export function verifyCommandFlow(id, prose, $) {
  if (["access", "account", "allocations", "slurm", "software", "submit-jobs"].includes(id)) {
    prose.find("br").each((_, el) => {
      assert($(el).prev().is("code") && $(el).next().is("code"), `Unexpected spacer in ${id}`);
    });
  }
  const inline = prose.find("code.inline-command");
  assert.deepEqual(inline.map((_, el) => $(el).text()).get(), inlineCommands[id] ?? [], id);
  inline.each((_, el) => assert($(el).parent().is("p") && el.prev?.data && el.next?.data, $(el).text()));
  const code = value => prose.find("code").filter((_, el) => $(el).text() === value);
  if (id === "access") {
    const policy = prose.children("p").contents().filter((_, el) => el.type === "text" && el.data.includes("must agree to comply"));
    assert.equal(policy.length, 1);
    policy[0].data = policy[0].data.replace("must agree to comply", "must agreeto comply");
    const host = code("login.tscc.sdsc.edu");
    assert.equal(host.length, 1);
    host.text(" login.tscc.sdsc.edu ");
    const line = code(cui).closest("p");
    assert.equal(line.text(), cui);
    assert(line.prev().text().endsWith("CUI login node:"));
    assert.equal(line.next("p").text(), "Authentication uses your UCSD AD password and Duo.");
    line.before(" ").after(". ");
  } else if (id === "allocations") {
    const example = code(partition);
    assert.equal(example.length, 1);
    example.text(" " + partition);
  } else if (id === "software") {
    for (const end of ["    -lpthread -lm", "$ module load gcc openmpi"]) {
      const last = code(end);
      assert.equal(last.length, 1);
      assert(last.is(":last-child"));
      last.closest("p").after(" ");
    }
  }
}
