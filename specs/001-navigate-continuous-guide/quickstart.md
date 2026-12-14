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

## Visual review

Open the core guide, a short companion and NIST beside the [official reference](https://www.sdsc.edu/systems/tscc/user_guide.html). At desktop width, compare the logo clear space, title band, document switcher, article measure and first visible section. At 320 CSS pixels, check that both marks fit, a command can be read and the NIST tree can be opened. Switch themes and repeat. Check that each MTDC paragraph reads through its period and that a keyboard user can identify and follow a companion link. The Playwright report includes desktop and phone screenshots for comparison. Record the maintainer’s visual disposition separately from the automated results.

Record the source SHA, canonical deployment revision and observed retirement status. Verify the fallback artifact at the canonical base.
