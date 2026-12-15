import {readFile} from "node:fs/promises";
import {test, expect} from "@playwright/test";

// Use the original captured strings as the independent copy oracle. Keep
// comments, blank separators, quoted arguments and option spelling intact.
test("SSH and job examples copy without editor padding or joined directives", async ({page}) => {
  const {rendered} = JSON.parse(await readFile("scripts/fixtures/guide-baseline.json", "utf8"));
  const [cpu, gpu, , openmp, amber] = rendered["submit-jobs"].scripts;
  const leftAlign = text => text.split("\n").map(line => line.trimStart()).join("\n");
  const expected = [
    [
      "#TSCC Account", "Host tscc", "  HostName login.tscc.sdsc.edu", "  User YOUR_USER_NAME",
      "  ControlPath ~/.ssh/%r@%h:%p", "  ControlMaster auto", "  ControlPersist 10",
    ].join("\n"),
    leftAlign(cpu),
    leftAlign(gpu).replace(/singularity exec -nv.+$/, "singularity exec -nv tensorflow2.9.sif python tensorflowtest.py"),
    [
      "import tensorflow as tf", 'print("TensorFlow version:", tf.__version__)',
      'hello = tf.constant("Hello, TensorFlow!")', "print(hello.numpy().decode())",
    ].join("\n"),
    "#" + openmp.replace(" #SBATCH --output slurm-%j.out", "\n#SBATCH --output slurm-%j.out"),
    leftAlign(amber).replace("bash #SBATCH", "bash\n#SBATCH").replace("srun  -n", "srun -n"),
  ];
  await page.goto("./#guide-access-linux-or-mac");
  const scripts = page.locator(':is([data-guide-section="access"], [data-guide-section="submit-jobs"]) pre:not([data-terminal-lines]) > code');
  await expect(scripts).toHaveCount(expected.length);
  for (const [i, text] of expected.entries()) {
    await scripts.nth(i).selectText();
    expect(await page.evaluate(() => getSelection().toString())).toBe(text);
  }
});

test("command introductions, inline examples and account placeholders copy cleanly", async ({page}) => {
  await page.goto("./#account");
  const guide = page.locator(".guide-reading");
  await expect(guide.locator("p").filter({hasText: /^\s*[.:]\s*$/})).toHaveCount(0);
  await expect(guide.locator("code:empty, p:empty")).toHaveCount(0);
  await expect(guide.locator("code").filter({hasText: "<code>"})).toHaveCount(0);
  const account = guide.locator('[data-guide-section="account"]');
  const explanation = account.locator('figure[data-source="TSCC_CLIENT_12.png"] + p');
  await expect(explanation).toContainText("each user has used during the reporting period.");
  await expect(explanation).toContainText("For user_13, the report shows 0.049% of the 18005006 SUs allowed.");
  await expect(explanation).toContainText("'Balance' represents the remaining SUs");
  await expect(explanation.locator("#guide-account-cwos")).toHaveText("17996083");
  await expect(account.getByText(/start and end see:$/)).toBeVisible();
  await expect(account.getByText("and/or", {exact: true})).toBeVisible();
  await expect(guide.getByText(/simply type:$/)).toBeVisible();
  const note = account.locator("p").filter({hasText: "Notice that you can either run"});
  await expect(note.locator("code")).toHaveText(["tscc_client", "tscc_client.sh"]);
  await expect(guide.locator("code").filter({hasText: /^Host tscc$/})).toBeVisible();
  for (const example of ["$ tscc_client -A <account>", "$ tscc_client -h", "$ man sreport", "$ top"]) {
    const code = guide.locator(".command-line").getByText(example, {exact: true}).last();
    await code.selectText();
    expect(await page.evaluate(() => getSelection().toString())).toBe(example);
  }
});

test("account and partition reports support selection and keyboard scrolling at 320px", async ({page}) => {
  await page.setViewportSize({width: 320, height: 720});
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
  const blocks = page.locator("pre[data-terminal-lines]");
  await expect(blocks).toHaveCount(18);
  const lineCounts = await blocks.evaluateAll(items => items.every(el =>
    el.tabIndex === 0 && el.textContent.split("\n").length === Number(el.dataset.terminalLines) &&
    getComputedStyle(el).whiteSpace === "pre" && getComputedStyle(el).overflowX === "auto"));
  expect(lineCounts).toBe(true);
  const gpu = blocks.filter({hasText: "NVIDIA-SMI"});
  await gpu.selectText();
  expect(await page.evaluate(() => getSelection().toString())).toBe(await gpu.textContent());
  const reports = page.locator(".guide-reading figure.terminal-output");
  await expect(reports).toHaveCount(5);
  for (const name of ["TSCC_Partition", "TSCC_CLIENT_12", "tscc_client_21", "tscc_client_32", "tscc_client_4"]) {
    const report = reports.and(page.locator(`[data-source="${name}.png"]`));
    const reference = await readFile(`docs/terminal/${name}.txt`, "utf8");
    const pre = report.locator("pre");
    await expect(report.locator("figcaption")).toBeVisible();
    await expect(pre).toHaveCSS("white-space", "pre");
    await expect(pre).toHaveCSS("overflow-x", "auto");
    await expect(pre).toHaveAttribute("tabindex", "0");
    // End the previous text selection before using the arrow for scrolling.
    // Otherwise the browser can use the first key to collapse the selection.
    await page.evaluate(() => getSelection().removeAllRanges());
    await pre.scrollIntoViewIfNeeded();
    await pre.focus();
    await expect(pre).toBeFocused();
    await expect(pre).toBeInViewport();
    expect(await pre.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => pre.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
    const sample = pre.locator("samp");
    await sample.selectText();
    expect(await page.evaluate(() => getSelection().toString())).toBe(reference.replaceAll("\r\n", "\n").replace(/\n$/, ""));
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("SSH commands and multiplexing paths copy intact at 320 pixels", async ({page}) => {
  await page.goto("./#access");
  const commands = page.locator('[data-guide-section="access"] .command-line > code');
  const login = commands.filter({hasText: "<your_username>"});
  const cui = commands.filter({hasText: "login-cui.tscc.sdsc.edu"});
  const ssh = "$ ssh <your_username>@login.tscc.sdsc.edu\n$ ssh -l <your_username> login.tscc.sdsc.edu";
  expect(await login.textContent()).toBe(ssh);
  expect(await cui.textContent()).toBe("ssh <username>_cui@login-cui.tscc.sdsc.edu");
  await page.setViewportSize({width: 320, height: 720});
  await expect(login).toHaveCSS("white-space", "pre");
  await login.selectText();
  expect(await page.evaluate(() => getSelection().toString())).toBe(ssh);
  const access = page.locator('[data-guide-section="access"]');
  const refs = access.locator(".inline-example");
  await expect(refs).toHaveText(["(i.e., chmod 600 ~/.ssh/config).", "~/.ssh/%r@%h:%p."]);
  const socket = access.locator("p").filter({hasText: "Leave the ControlPath value"});
  await expect(socket).toContainText("control socket in the ~/.ssh/ directory on your computer");
  await expect(socket).toContainText("%r with your TSCC username, %h with the remote hostname, and %p with the remote port number");
  for (const [code, value] of [
    [access.locator("#guide-access-linux-or-mac + p > code"), "~/.ssh/config"],
    [refs.first().locator("code"), "chmod 600 ~/.ssh/config"],
    [refs.last().locator("code"), "~/.ssh/%r@%h:%p"],
    [commands.filter({hasText: "$ ssh tscc"}), "$ ssh tscc"],
  ]) {
    await code.selectText();
    expect(await page.evaluate(() => getSelection().toString())).toBe(value);
    expect(await code.evaluate(el => el.getClientRects().length)).toBe(1);
  }
  // Both ends of each inline expression, including punctuation outside
  // the selectable code, must remain on the same line.
  expect(await refs.evaluateAll(items => items.every(el => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const fragments = [...range.getClientRects()];
    return Math.max(...fragments.map(r => r.top)) < Math.min(...fragments.map(r => r.bottom));
  }))).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
