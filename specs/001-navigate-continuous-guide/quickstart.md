# Validate the four-document release

Run from the source repository root in a clean checkout. Use the Node version in `.nvmrc` and the checked-in lockfile. Record the commit, environment, browser and results. The commands below are provided by the existing project. The canonical path behavior and acceptance cases describe the proposed implementation.

```powershell
node --version
npm ci --ignore-scripts
npm audit --audit-level=high
npm audit --omit=dev --audit-level=high
npm test
npm run build
npx --no-install playwright install chromium
npm run test:e2e
```

Check the exit status after each command. In CI use the existing Linux browser installation step with system dependencies. At the planning revision the full audit previously failed. Record and fix findings before treating a build as release evidence.

## Preview the production prefix

Mount the candidate artifact at `/TSCC-User-Guide/` on a local static server with directory indexes and real 404s. Exercise this single prefix in CI. For an existing preview:

```powershell
$env:DOCS_TEST_URL = 'http://127.0.0.1:43179/TSCC-User-Guide/'
npm run test:e2e
Remove-Item Env:DOCS_TEST_URL
```

Run the canonical tests with the old project unavailable.

## Reader smoke test

1. Open the canonical guide at a 320-pixel viewport. Expand the contents with the keyboard, navigate to the home file system quota subsection, and confirm heading focus. Copy its address, reload and confirm the same heading and expanded ancestors.
2. Close all sidebar branches. Use browser Find for the Lustre quota command. Confirm it also appears in print preview and copies intact. Check page-wide and block-local scrolling separately. On desktop compare long code and prose widths with the sidebar visible.
3. Select Hotel and check the new-tab warning before activation. Verify the new address, title, theme and standalone article. The core and NIST have contents controls. Condo and Hotel use the full reading column. Close the tab and confirm the same guide position. Repeat for the other companions and for links from a search result and a return link.
4. Use the [URL contract](contracts/urls.md) to check the replacement links, deep headings, local search index, images and canonical metadata on the public site. Check retirement of the old path separately.
5. Attach Playwright and axe reports from the desktop and mobile projects. Record manual checks in light and dark themes, including visible focus, screen-reader heading order, disclosure state, current section and new-tab announcements. Record the two reader findability observations from [the plan](plan.md). Identify skipped checks explicitly.

## Reading and navigation checks

Repeat these checks in light and dark themes on desktop, on a 320 CSS pixel wide phone and at 568 × 320 CSS pixels in landscape.

1. Open `#guide-access-logging-in-for-general-use` directly. Check that **Get access and sign in → Sign-in methods → Logging In for general use** matches the article headings. Open the mobile contents if needed. With Space or Enter, collapse **Sign-in methods**, then **Get access and sign in**. The marker should move to each collapsed parent in turn. Reopen both and check that the original heading is marked. Focus and the selected heading should remain clear of the pinned header.
2. Copy the general SSH example into a plain text editor. Expect exactly two lines, with `<your_username>@login.tscc.sdsc.edu` intact on the first and `-l <your_username> login.tscc.sdsc.edu` on the second. Check that the separate CUI example still uses `login-cui.tscc.sdsc.edu`.
3. Find **TSCC Cluster Utilization** under `#account` and **PartitionName=hotel** under `#allocations`. Compare the four reports and the partition example to the [original images](../../static/img/tscc). Select and copy the output, then use the arrow keys to scroll a wide example without moving the page sideways.
4. On each document, check the blue title band and H1 at the top. The core guide also shows the cluster name above the title. Scroll to a subsection and then the footer. The band should scroll away with the article while both marks, navigation, search, theme control and a single **Back to top** control stay visible. Compare service, social, news, contact, legal and giving links to the [official footer](https://www.sdsc.edu/systems/tscc/user_guide.html). Tab through the links, then activate **Back to top** with Enter. Expect the title band to reappear with focus at the H1. Check print preview for a single title and no repeated controls.
5. Separately, test a 320 × 256 CSS pixel viewport, equivalent to 400% zoom on a 1280 × 1024 viewport. Check both marks at the page start. Scroll to a subsection. The title band scrolls away and the logo row may also scroll away to preserve reading space. Verify that the toolbar stays pinned, the heading is readable and **Back to top** reveals both marks and the page title again.
6. Open the four documents and search with light and dark browser preferences. The navy SDSC icon should keep its white background on every tab, even when the article and tab themes differ.
7. Under **Account and usage**, check that the two client names have no visible tags. Copy `$ tscc_client -A <account>` into a plain text editor. Check for a normal space after `-A` and no empty code badge below. Verify the first report still shows 0.049% for `user_13` and the explanation preserves the balance of 17,996,083 SUs. Check that no punctuation is stranded after `$ man sreport` or `$ top`.

## Final review

- Start at the title and proceed directly to the first topic. Check the four documents and local index for residual credit links or introductory shortcuts. Keep the source manifest.
- Tab off the open mobile contents on the core and NIST pages. Verify the next focused link can be seen and activated. Check the location announcement while tabbing and during continuous reading.
- At 320 CSS pixels with doubled text, type and submit a search. At combined zoom and doubled text verify all toolbar controls are reachable and the article still scrolls. Inspect column names for node type and compiler language.
- Review [release evidence](release.md) alongside CI and the final public URL checks.

## Visual review

Open the core guide, a short companion and NIST beside the [official reference](https://www.sdsc.edu/systems/tscc/user_guide.html). At desktop width, compare the logo clear space, title band, document switcher, article measure and first visible section. At 320 CSS pixels, check that both marks fit, a command can be read and the NIST tree can be opened. Switch themes and repeat. Check that each MTDC paragraph reads through its period and that a keyboard user can identify and follow a companion link. The Playwright report includes desktop and phone screenshots for comparison. Record the maintainer’s visual disposition separately from the automated results.

Record the source SHA, canonical deployment revision and observed retirement status. Verify the fallback artifact at the canonical base.
