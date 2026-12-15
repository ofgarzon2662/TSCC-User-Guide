# Implementation tasks · Read and navigate the TSCC User Guide

Branch `codex/spec-kit-foundation`. Inputs: [current requirements](spec.md), [plan](plan.md), [content map](content-map.md), [URL contract](contracts/urls.md), [release sequence](research.md), [quickstart](quickstart.md). Paths below are relative to the repository root unless linked. The numbered stories adapt the four historical reader journeys to the current NAV requirements. Check a task only after its stated result is verified.

## Phase 1 · Prepare evidence and the release gates

- [x] T001 [P] Reconcile the storage, Slurm and program-policy placements in [content-map.md](content-map.md) against the 14 source files at `1ab4bae`. Record the editorial disposition for each ambiguous heading before moving its content.
- [x] T002 [P] Reproduce the two CI audit commands in `SECURITY-REVIEW.md` against the current lockfile, trace high findings to dependency paths, and apply reviewed fixes in `package.json` and `package-lock.json`. Record versions, residual findings and the results of clean installation, audit, build and regression checks. Both high-threshold audits must pass before release.
- [x] T003 Maintainer approved retiring the preproduction prefix at initial launch. The one-time exception is recorded in `.specify/memory/constitution.md` v3.0.0 and the constitution check in [plan.md](plan.md).
- [x] T004 [P] Freeze the pre-change source-block and URL inventory from `1ab4bae` and `source-manifest.json` in `scripts/fixtures/guide-baseline.json`. Capture all 13 former topic routes, 136 mapped fragment entries and actual root IDs. Record per-block source ranges, content fingerprints, table associations, code text and referenced assets; compare against the pinned checkout independently of the new generator.

## Phase 2 · Shared foundation

- [x] T005 After T001 and T004, extend `src/guide-sections.mjs` with the reviewed four-document ownership and outline. Implement these fields and their constraints: `Document.key`, `Document.canonicalPath`, `Document.pageTitle`, `Document.orderedRootTopics` ([data model](data-model.md)). `Heading.id`, `Heading.documentKey`, `Heading.parent`, `Heading.order`, `Heading.title`, `Heading.sourceLocation` ([data model](data-model.md)). `SourceBlock.sourcePath`, `SourceBlock.sourceRangeOrOrdinal`, `SourceBlock.kind`, `SourceBlock.owningHeading`, `SourceBlock.destination`, `SourceBlock.contentFingerprint` ([data model](data-model.md)).
- [x] T006 Validate T005 in `scripts/guide-sections.test.mjs`: four unique document paths, exactly one owning section per source block, acyclic parentage, stable IDs unique within a page, no skipped levels, and every frozen source range accounted for. Include a duplicate-label case.
- [x] T007 Update `docusaurus.config.mjs`, `playwright.config.mjs` and `.github/workflows/ci.yml` so a candidate can be built and tested at the exact `/TSCC-User-Guide/` prefix locally and in a PR. Preserve the existing live site while the candidate is under review. Prove a PR cannot deploy and a pre-cutover main build cannot publish the candidate under the old prefix. Before T010, configure `package.json` and `scripts/routes.mjs` so the canonical build bypasses the old post-build stub writer. Make `scripts/check-build.mjs` use the candidate route contract instead of expecting legacy stubs. Use a clean output directory on each candidate build.

**Foundation checkpoint.** T005–T007 establish the reviewed ownership model and isolated preview. T002 is a release gate and T003 records approval of the retirement exception. Neither blocks editorial inventory.

## Phase 3 · US1 — Read and navigate a document (P1, first preview)

**Acceptance:** Read each document continuously. Jump to a storage subsection from the tree at desktop and 320 pixels; close the tree, find and copy the Lustre quota command, and locate it in print.

- [x] T008 [P] [US1] Update content assertions in `scripts/check-build.mjs` against the frozen inventory. Assert four documents with one H1 each, matching outline order, intact prose, table cells, source code whitespace, images and captions. Account explicitly for reviewed heading changes and the inventoried inline-to-block changes. Inspect final built HTML after all post-build steps: each companion must contain its own H1 and a source passage and must not redirect.
- [x] T009 [P] [US1] Add reader-journey tests in `e2e/reading.spec.mjs` for nested disclosure, direct entry, Back/Forward, mobile selection and heading focus, print visibility, screen-width overflow and exact command copy. Capture that the historical build does not satisfy the four-document expectations. With T010, replace the old 13-sections-in-one-document assertion and topic-redirect loop in `e2e/guide.spec.mjs` with per-document content and asset counts and direct canonical destinations. Update the storage narrow-view and Technical Summary tests to open their mapped canonical fragments directly. Retain coverage of every migrated image across the four pages. Preserve historical mappings in T004. With T011, migrate the old Hotel-in-contents test to a core same-page jump. Exercise cross-page Hotel entry in T014/T016.
- [x] T010 [US1] Implement four clean outputs in `scripts/assemble-guide.mjs` from the reviewed MDX sources and T005 mapping. Clean stale generated routes between builds; preserve tables, examples, warnings and the accessible hardware figure. Pass the content checks from T008.
- [x] T011 [US1] Implement nested heading links and separate disclosure buttons in `src/components/GuideContents.jsx`. Implement `OutlineState.currentDocument`, `OutlineState.currentHeading`, `OutlineState.expandedBranches`, `OutlineState.mobileDisclosureState` ([data model](data-model.md)). Reveal ancestors on hash entry and history navigation; deliberate selection focuses the heading and closes the mobile outline. Passive scrolling updates the marker without moving focus or adding history.
- [x] T012 [US1] Apply branch guides, visible focus and non-color current markers in `src/css/custom.css`. Keep article text visible with branches closed. Scope left alignment and the ~75ch cap to prose, allow the article width for technical blocks, and confine narrow-screen overflow to the individual block. Preserve official brand marks.
- [x] T013 [US1] Inventory sentence-introduced commands across all 14 `docs/*.mdx` sources in [content-map.md](content-map.md). Give each complete command its own block below its instruction, keeping short references inline. In `e2e/reading.spec.mjs` verify the Lustre quota command, the CUI login SSH command from `docs/access.mdx`, and an inline command name. Compare exact text and indentation to the frozen baseline. Apply NAV-08 theme colors and monospace styling to inline commands and block tokens in `src/css/custom.css`. Run the reading tests in both themes, checking all token contrasts including comments (≥4.5:1), desktop width, grayscale recognition and 320-pixel reflow.

## Phase 4 · US2 — Follow and share the right address (P1)

**Acceptance:** Open Hotel, Condo and NIST from the core guide with advance new-tab notice. Return to the same position. Open migrated subsection addresses directly under the final prefix.

- [x] T014 [P] [US2] Add contract cases in `e2e/addresses.spec.mjs` for native same-tab heading navigation, cross-document new-tab notices and opener isolation, return links, preserved origin position, and direct entry to each replacement URL in [contracts/urls.md](contracts/urls.md). Use the old URLs only as migration inputs.
- [x] T015 [P] [US2] After T003, T005 and T010, use `scripts/check-build.mjs` to validate each frozen migration entry against a real canonical destination. Implement `LegacyAddress.publicPrefix`, `LegacyAddress.oldPath`, `LegacyAddress.oldFragment`, `LegacyAddress.canonicalDocument`, `LegacyAddress.optionalHeading` ([data model](data-model.md)). Resolve by the full prefix/path/fragment tuple and test repeated fragment names on different paths. Assert that the final release artifact contains no old-prefix stubs.
- [x] T016 [US2] Resolve generated prose and companion links in `scripts/assemble-guide.mjs` and navbar links in `docusaurus.config.mjs` by owning document. Separate companion destinations from the page contents. Use the same visible and accessible new-tab notice and opener isolation across cross-page links; preserve native same-page hashes and modified clicks. Pass T014.
- [x] T017 [US2] Update maintained public URLs and repository references in `README.md`, `docusaurus.config.mjs` and the publication workflow. Check generated navigation, sitemap, assets and metadata with the old site unavailable. List externally maintained links requiring updates in [research.md](research.md).

## Phase 5 · US3 — Find a passage by searching (P2)

**Acceptance:** Search for Open OnDemand and a heading unique to each companion; each matching result opens its owning document at the correct heading.

- [x] T018 [P] [US3] Add four-document search cases in `e2e/search.spec.mjs`, including visible and accessible new-tab notice, keyboard selection, query highlighting and resolved destination. Exercise the production build’s index.
- [x] T019 [US3] Configure canonical-only indexing in `docusaurus.config.mjs` and apply the T016 link treatment at the search results renderer under `src/theme/SearchPage/`. Preserve the query and fragment. In this increment replace the same-tab result assertion in `e2e/guide.spec.mjs` with the T018 new-tab case. Verify results for all four documents with T018 and check that search runs with the old site unavailable.

## Phase 6 · US4 — Retain a reading preference (P2)

**Acceptance:** Toggle dark mode with the keyboard, open a companion in another tab, reload, visit search, and switch back. The reader can reach main content on each document.

- [x] T020 [P] [US4] Adapt theme and skip-link tests in `e2e/guide.spec.mjs` to cover all four documents and search, theme persistence across tabs/reloads, and both desktop and mobile projects.
- [x] T021 [US4] Verify the existing shared theme and main-content landmarks through `src/theme/Layout/index.jsx` and `docusaurus.config.mjs` on all routes. Fix any route-specific issues exposed by T020. Pass the tests in both themes.

## Phase 7 · Accessibility, release and recovery

- [x] T022 Exercise [quickstart.md](quickstart.md) on a clean candidate. Run build checks, both audit gates and the Playwright/axe matrix on the built site in GitHub Actions with results attached via `.github/workflows/ci.yml`. Include open and closed tree states, search, new tabs and code contrast. Record commit and run URL.
- [ ] T023 Carry out the manual checks in [quickstart.md](quickstart.md): keyboard, touch, screen-reader hierarchy, expansion state and announcements, browser Find, print preview and grayscale. Observe a reader finding a home quota and a Hotel policy. Record results per NAV ID, remediate failures and rerun affected cases.
- [ ] T024 Rehearse fallback at the final prefix per [research.md](research.md). Identify and verify the distinct fallback build, source SHA, artifact digest and retrieval location; test deployment failure and application regression recovery separately, verify exact repository-name availability, rename and Pages permissions, protection settings, and deployment controls. Check T002, T003, T022 and T023 before scheduling the cutover.
- [ ] T025 At authorized cutover, follow [research.md](research.md) to rename the existing repository once to `TSCC-User-Guide`, update its Git remote, verify settings and deploy the tested SHA using `.github/workflows/ci.yml`. Record the deployment URL and SHA.
- [ ] T026 Verify the live core and three companions, representative links from [contracts/urls.md](contracts/urls.md), search, assets, tab behavior and retirement of the preproduction site. Record observed old-path responses and new-path headings in the release record alongside [quickstart.md](quickstart.md). If verification fails, recover at the final prefix using T024 and repeat the live checks.

## Dependencies and delivery

T001 and T004 feed T005 → T006. T007 can proceed once the final path is known. After the foundation checkpoint, T008 and T009 can run together. Deliver US1 as the first local preview. US2 builds on its four generated pages. Within US2, T014 and T015 can proceed together once their prerequisites pass. T018 (US3) and T020 (US4) can proceed alongside each other against the stable page and link contracts. Complete T020 edits to `e2e/guide.spec.mjs` before T019 edits that file. Serialize edits to shared configuration and CSS. T019 needs T016; T021 needs T020 and cross-tab navigation. Finish all four stories before T022–T026. T025 and T026 run in order.

## Traceability

| Requirement | Delivery and verification |
| --- | --- |
| NAV-01 content fidelity | T001, T004–T006, T008, T010, T023 |
| NAV-02 continuous reading | T009–T012, T023 |
| NAV-03 hierarchical contents | T005, T006, T009, T011, T012, T023 |
| NAV-04 accessible navigation | T009, T011, T012, T020–T023 |
| NAV-05 link and tab behavior | T014, T016, T018, T019, T026 |
| NAV-06 single production address | T003, T004, T007, T014–T017, T024–T026 |
| NAV-07 search, skip and theme | T018–T022, T026 |
| NAV-08 code color and contrast | T009, T013, T022, T023 |
| NAV-09 prose and technical layout | T008, T009, T012, T013, T023 |
| UX-01–03 branding, page layouts and indirect costs | T027–T030 |
| UX-04–05 terminal output and SSH | T031–T032, T036 |
| UX-06–07 headings, contents and pinned controls | T033–T034, T036 |
| UX-08 institutional footer | T035–T036 |
| UX-09 single SDSC icon for light and dark tabs | T037 |
| UX-10–11 punctuation and copyable code | T038–T039 |
| UX-12 account usage explanation | T040 |
| UX-13 multiplexing paths, punctuation and commands | T041, T052 |
| UX-14 formatting audit across all four articles and technical examples | T042–T044 |
| UX-15 direct entry and accessible controls | T045 and the convergence checks below |

## Visual revision from maintainer review

- [x] T027 Apply UX-01 and UX-02 to the shared masthead, document switcher, title area and contents tree. Verify both authentic marks, clear space, theme visibility and responsive layout.
- [x] T028 Apply NAV-03 and NAV-05 to all four page layouts and cross-document links. Verify sidebar presence on core and NIST, its absence on Condo and Hotel, accessible new-tab names, visual icons and native tab behavior.
- [x] T029 Correct the shared indirect-costs sentence and check the final paragraph, link and period on the three companion pages under UX-03.
- [x] T030 Compare rendered desktop and phone views in both themes, run content fidelity, Playwright and axe checks, and record candidate evidence. Human visual acceptance and the existing reader evaluation remain open.

## Reading and navigation follow-up

**Analysis.** The previous image count in T009 described the imported guide. Keep all nine source assets for comparison, then verify four rendered images and five text examples. The three added access headings group existing sections without moving source passages or changing their bookmarks. UX-07 accounts for the space the two marks need at high zoom. These changes preserve the four-document release scope and the T023 reader checks.

- [x] T031 [P] UX-04 Transcribe the four account reports and the partition output, verify against the five source assets, and replace their rendered images with accessible text in the assembly and build checks. Check the retained images separately.
- [x] T032 UX-05 Correct general-use SSH wrapping. Verify the two complete lines and preserve the independent CUI command and prose baseline.
- [x] T033 UX-06 Update the access hierarchy in the content map, heading model, assembly and navigation. Check existing hashes, nesting, keyboard operation and heading differentiation on both layouts.
- [x] T034 [P] UX-07 Pin the masthead and toolbar. Keep the blue title band in the article so it scrolls out of view. Reserve space for the pinned rows and add a persistent keyboard-accessible return control. Check the page start, deep links, mobile disclosure, footer, return focus and print on all four documents.
- [x] T035 [P] UX-08 Implement the shared footer from the official reference with accessible links and local marks. Check the destinations and the responsive layout.
- [x] T036 After T031–035, run the production build, tests, desktop/mobile Playwright and axe checks. Inspect the integrated site and record results. Retain the release evaluation under T023.
- [x] T037 [P] UX-09 Use one official navy-on-white SDSC icon through the shared Docusaurus favicon setting. Verify a single unconditional local icon and its hash for both browser color preferences on each document and search.
- [x] T038 UX-10 Attach punctuation to the two command introductions during assembly. Check the rendered passages, exact command text, `and/or`, sample output and ellipses against the unchanged source and baseline.
- [x] T039 UX-11 Repair the three inline references, remove eight empty code elements and any wrappers left empty, and convert nonbreaking spaces one for one in the 15 affected displayed command strings after UX-05. Verify exact copying, indentation, arguments, placeholders and unchanged surrounding prose.
- [x] T040 UX-12 Clarify only the usage period and displayed percentage and correct “remainins” in the first Account/User explanation. Check the dated report, numeric values, account bookmark mapping from `#cwos` to `#guide-account-cwos` and unchanged remainder against the baseline.
- [x] T041 UX-13 Keep the permissions example inline, join the socket path and trim the file path and SSH example. Check exact copies, 320-pixel reflow and the built guide against the original configuration values and prose, allowing the indentation specified in T044.
- [x] T042 UX-14 Scan all four rendered articles for stray spacing, broken inline text, detached punctuation, blank or break-only labels and wrappers, empty code and visible markup. Compare findings with the source and fix confirmed formatting defects while preserving wording, IDs and meaningful line breaks and alignment.
- [x] T043 UX-14 After T042, run automated build and browser regression checks across all four documents. Verify copied examples and inspect representative passages on each page at 320 CSS pixels and desktop width in both themes. Record the results and any unresolved cases.
- [x] T044 UX-14 Repair the reviewed spacing and line breaks in the two Hotel scripts, TensorFlow, OpenMP, GPU job and SSH configuration. Restore the missing leading `#` in the OpenMP script and verify its first line is `#!/bin/bash`. Independently verify exact copied text, options, comments, strings and deliberate separators. Keep all source fixtures and original images unchanged.

## Earlier candidate verification

The six technical examples were compared character by character after selection in both Playwright projects. All four Bash examples passed syntax-only checks with `bash -n`. The TensorFlow example parsed with Python 3.11 using `ast.parse`. No cluster connection, job submission or runtime validation was performed. The OpenMP source uses `--output` twice. This pass preserves those options for a TSCC maintainer to review.

The reading and navigation follow-up at [b6d9b63](https://github.com/ofgarzon2662/tscc-docs/actions/runs/49426207074) passed the production build, nine unit tests and 54 desktop and mobile Playwright cases locally, including axe scans. Both npm audits found zero vulnerabilities. Review at 320 and 1440 CSS pixels covered all four documents in light and dark. The toolbar stayed in reach, the title scrolled away, and Back to top restored heading focus. At 320 × 256 the logo row can scroll away. The navigation and article remain usable. Both tab preferences loaded the same official navy-on-white SDSC image.

The whitespace audit checked inline punctuation and page overflow across all four pages at 86 viewport widths from 320 through 1440 CSS pixels. It found a stranded path comma and separated new-tab indicators. The repeat scan passed after the repairs. The build verifies five transcripts, 18 groups of imported terminal lines, the original commands and the reviewed changes to the first account explanation. The only removed table row was a blank spacer below the GPU allocation factor header. Empty cells within populated rows retain their original positions. See the release review below.

The earlier visual revision passed the production build, nine unit tests and the 40-case desktop/mobile Playwright suite locally. Direct review compared the official guide with the revised pages at 320, 375 and 1440 CSS pixels in both themes. At 320 the two 150-pixel marks stack. At 375 they fit side by side. The MTDC link and its period share a line, short companions have a single reading column, and the desktop core and NIST trees occupy the right rail. The dark-theme print check yielded black body text on white. The next review covers the T023 checks. [Current verification and screenshot report](https://github.com/ofgarzon2662/tscc-docs/pull/5/checks)

GitHub Actions verified commit `9b7fd84dd94340572d622b698d101884f1b056f3` on a clean Ubuntu runner. Eight unit tests and 30 desktop/mobile Playwright tests passed. Both npm audits reported zero vulnerabilities. The workflow retained the built site and the accessibility reports as PR artifacts. [Verification run](https://github.com/ofgarzon2662/tscc-docs/actions/runs/49412532959)

The four-document production build passed locally at the canonical base. The build checks covered the original rendered prose, tables, code examples, image descriptions and migrated targets against the frozen baseline. Desktop and mobile Playwright covered the four-document search index, new-tab behavior and opener isolation, keyboard selection, mobile navigation, theme persistence, 320-pixel reflow, and axe scans.

Direct visual checks covered the storage page on desktop and at 320 pixels, grayscale code recognition, browser Find, and print rendering. Accessibility-tree inspection exposed nested disclosure buttons, current location, heading focus, and new-tab notices in both themes. See the release review below for updated screen-reader and navigation evidence.

## Maintainer review at `9c9cab9`

- [x] T045 Apply UX-15 to the opening layout and all 13 generated source credits. Check the four built articles, search and unchanged source inventory, operational text and destinations.

**Analysis.** The lead, shortcuts and generated credits are presentation elements outside the imported operational material. NAV-01 and principle 1 retain the source record. NAV-04 and UX-07 require visible keyboard focus even after leaving the outline. The table labels describe existing data. No constitutional amendment or production URL change is required for these edits.

## Phase 8: Convergence

- [x] T046 CRITICAL Close mobile contents when keyboard focus leaves the outline and verify the next target is visible on core and NIST per Constitution 3, NAV-04 and UX-07 (partial)
- [x] T047 CRITICAL Restore a usable search field at 200% text and 320 CSS pixels and check for overflow per Constitution 3 and UX-15 (partial)
- [x] T048 Name the empty node and compiler table headers without changing data or the visible wording per UX-15 (missing)
- [x] T049 Exercise expanded contents and populated search with axe in both themes in CI per Principle 3 and NAV-07 (partial)
- [x] T050 Distinguish historical CI counts from the December 14 lockfile review and record current gates per plan security review and T002 (partial)
- [x] T051 Follow up on T023 and T047. Verify current-section speech during continuous reading and focus, and retain article access with combined zoom and enlarged text per UX-07 and UX-15.

## Release review · December 14, 2026

The [verification record](release.md) separates the checks performed on this candidate from the deployment and reader evidence. Use the linked CI run for the exact tested source revision. The production prefix is activated only by the authorized repository rename and a verified main build.

## Control socket correction at `2f07c5c`

- [x] T052 UX-13 Clarify the local directory, socket name substitutions and per-connection session limit in the Linux or Mac instructions. Keep the shipped SSH configuration and commands intact. Check rendered prose, exact copies, 320-pixel reflow and both themes.

**Analysis.** The original paragraph misidentified the full template as a directory. This limited correction supersedes T041's wording freeze for that explanation only. NAV-01 retains the imported source, all configuration values and the fragment. Principles 1 and 5 apply through the OpenSSH references and UX-13 acceptance checks.

**Verification.** The production build, nine unit tests, eight targeted desktop and mobile Playwright cases, and both npm audits passed. OpenSSH `ssh -G` read the rendered configuration offline and expanded the filename to `YOUR_USER_NAME@login.tscc.sdsc.edu:22`. The literal template copied intact at 320 and 1280 CSS pixels.
