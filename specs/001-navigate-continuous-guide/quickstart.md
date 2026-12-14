# Validate the four-document release

Run from the source repository root in a clean checkout. Use the Node version in `.nvmrc` and the checked-in lockfile. Record the commit, environment, browser and results. The commands below are provided by the existing project. The two-prefix behavior and acceptance cases describe the proposed implementation.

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

## Preview both public prefixes

As part of implementation, extend the production build to stage two sibling directories under one preview root, `TSCC-User-Guide/` and `tscc-docs/`. Put the complete canonical artifact in the first and the legacy artifact in the second. Serve their parent with a static file server that honors directory indexes and real 404s. Configure the existing Playwright webServer to serve that fixture by default in CI. For an already running preview, use the current `DOCS_TEST_URL` override, for example:

```powershell
$env:DOCS_TEST_URL = 'http://127.0.0.1:43179/TSCC-User-Guide/'
npm run test:e2e
Remove-Item Env:DOCS_TEST_URL
```

The tests must derive the legacy root from the same origin, open both actual prefixes, and exercise redirects with browser navigation. A canonical-only server cannot verify the cutover.

## Reader smoke test

1. Open the canonical guide at a 320-pixel viewport. Expand the contents with the keyboard, navigate to the home file system quota subsection, and confirm heading focus. Copy its address, reload and confirm the same heading and expanded ancestors.
2. Close all sidebar branches. Use browser Find for the Lustre quota command. Confirm it also appears in print preview and copies intact. Check page-wide and block-local scrolling separately. On desktop compare long code and prose widths with the sidebar visible.
3. Select Hotel and check the new-tab warning before activation. Verify the new address, title, theme and local heading tree. Close the tab and confirm the same guide position. Repeat for the other companions and for links from a search result and a return link.
4. Run the [URL contract](contracts/urls.md) against both prefixes, including unknown and encoded fragments and the no-script cases. On the deployed pair record actual final URLs and headings. Confirm the public canonical search index, static assets and full-size hardware figure load from the correct base.
5. Attach Playwright and axe reports from the desktop and mobile projects. Record manual checks in light and dark themes, including visible focus, screen-reader heading order, disclosure state, current section and new-tab announcements. Record the two reader findability observations from [the plan](plan.md). Identify skipped checks explicitly.

Keep release records for source SHA, publication workflow revision and legacy deployment revision. Report build verification, canonical live validation and legacy live validation independently.
