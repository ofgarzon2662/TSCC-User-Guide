# Implementation tasks · Read and navigate the TSCC User Guide

Branch `codex/spec-kit-foundation`. Inputs: [current requirements](spec.md), [plan](plan.md), [content map](content-map.md), [URL contract](contracts/urls.md), [release sequence](research.md), [quickstart](quickstart.md). Paths below are relative to the repository root unless linked. The numbered stories adapt the four historical reader journeys to the current NAV requirements. Check a task only after its stated result is verified.

## Phase 1 · Prepare evidence and the release gates

- [ ] T001 [P] Reconcile the storage, Slurm and program-policy placements in [content-map.md](content-map.md) against the 14 source files at `1ab4bae`. Record the editorial disposition for each ambiguous heading before moving its content.
- [ ] T002 [P] Reproduce the two CI audit commands in `SECURITY-REVIEW.md` against the current lockfile, trace high findings to dependency paths, and apply reviewed fixes in `package.json` and `package-lock.json`. Record versions, residual findings and the results of clean installation, audit, build and regression checks. Both high-threshold audits must pass before release.
- [ ] T003 [P] Obtain the maintainer’s disposition on the proposed preproduction exception in [spec.md](spec.md). On approval, record the amendment in `.specify/memory/constitution.md` and synchronize the constitution check in [plan.md](plan.md). Required before implementing retirement of the old address.
- [ ] T004 [P] Freeze the pre-change source-block and URL inventory from `1ab4bae` and `source-manifest.json` in `scripts/fixtures/guide-baseline.json`. Capture all 13 former topic routes, 136 mapped fragment entries and actual root IDs. Record per-block source ranges, content fingerprints, table associations, code text and referenced assets; compare against the pinned checkout independently of the new generator.

## Phase 2 · Shared foundation

- [ ] T005 After T001 and T004, extend `src/guide-sections.mjs` with the reviewed four-document ownership and outline. Implement the [data model](data-model.md) fields for Document (key, canonical path, page title, ordered root topics), Heading (ID, document key, parent, order, title, source location), and Source block (path, range or ordinal, kind, owner, destination, fingerprint).
- [ ] T006 Validate T005 in `scripts/guide-sections.test.mjs`: four unique document paths, exactly one owning section per source block, acyclic parentage, stable IDs unique within a page, no skipped levels, and every frozen source range accounted for. Include a duplicate-label case.
- [ ] T007 Update `docusaurus.config.mjs`, `playwright.config.mjs` and `.github/workflows/ci.yml` so a candidate can be built and tested at the exact `/TSCC-User-Guide/` prefix locally and in a PR. Preserve the existing live site while the candidate is under review. Prove a PR cannot deploy and a pre-cutover main build cannot publish the candidate under the old prefix.

**Foundation checkpoint.** T005–T007 establish the reviewed ownership model and isolated preview. T002 is a release gate and T003 gates retirement work. Neither blocks editorial inventory.

## Phase 3 · US1 — Read and navigate a document (P1, first preview)

**Acceptance:** Read each document continuously. Jump to a storage subsection from the tree at desktop and 320 pixels; close the tree, find and copy the Lustre quota command, and locate it in print.

- [ ] T008 [P] [US1] Update content assertions in `scripts/check-build.mjs` against the frozen inventory. Assert four documents with one H1 each, matching outline order, intact prose, table cells, source code whitespace, images and captions. Account explicitly for reviewed heading changes and the quota example’s inline-to-block change.
- [ ] T009 [P] [US1] Add reader-journey tests in `e2e/reading.spec.mjs` for nested disclosure, direct entry, Back/Forward, mobile selection and heading focus, print visibility, screen-width overflow and exact command copy. Capture that the historical build does not satisfy the four-document expectations.
- [ ] T010 [US1] Implement four clean outputs in `scripts/assemble-guide.mjs` from the reviewed MDX sources and T005 mapping. Clean stale generated routes between builds; preserve tables, examples, warnings and the accessible hardware figure. Pass the content checks from T008.
- [ ] T011 [US1] Implement nested heading links and separate disclosure buttons in `src/components/GuideContents.jsx`. Bind [Outline state](data-model.md) to document, current heading, expanded branches and mobile disclosure. Reveal ancestors on hash entry and history navigation; deliberate selection focuses the heading and closes the mobile outline. Passive scrolling updates the marker without moving focus or adding history.
- [ ] T012 [US1] Apply branch guides, visible focus and non-color current markers in `src/css/custom.css`. Keep article text visible with branches closed. Scope left alignment and the ~75ch cap to prose, allow the article width for technical blocks, and confine narrow-screen overflow to the individual block. Preserve official brand marks.
- [ ] T013 [US1] Format the complete Lustre command below its instruction in `docs/storage.mdx`, retaining the literal command, arguments and path. Apply NAV-08 theme colors and monospace styling to inline commands and block tokens in `src/css/custom.css`. Run the reading tests in both themes, checking all token contrasts including comments (≥4.5:1), desktop width, grayscale recognition and 320-pixel reflow.

## Phase 4 · US2 — Follow and share the right address (P1)

**Acceptance:** Open Hotel, Condo and NIST from the core guide with advance new-tab notice. Return to the same position. Open migrated subsection addresses directly under the final prefix.

- [ ] T014 [P] [US2] Add contract cases in `e2e/addresses.spec.mjs` for native same-tab heading navigation, cross-document new-tab notices and opener isolation, return links, preserved origin position, and direct entry to each replacement URL in [contracts/urls.md](contracts/urls.md). Use the old URLs only as migration inputs.
- [ ] T015 [P] [US2] After T003, T005 and T010, update `scripts/routes.mjs`, `scripts/check-build.mjs` and the redirect step in `package.json` / `scripts/write-guide-redirects.mjs`. Implement the [Legacy address mapping](data-model.md) for prefix, old path, old fragment, owning document and optional heading. Validate every frozen input’s replacement and exclude old-prefix stubs from the release artifact.
- [ ] T016 [US2] Resolve generated prose and companion links in `scripts/assemble-guide.mjs` and navbar links in `docusaurus.config.mjs` by owning document. Separate companion destinations from the page contents. Use the same visible and accessible new-tab notice and opener isolation across cross-page links; preserve native same-page hashes and modified clicks. Pass T014.
- [ ] T017 [US2] Update maintained public URLs and repository references in `README.md`, `docusaurus.config.mjs` and the publication workflow. Check generated navigation, sitemap, assets and metadata with the old site unavailable. List externally maintained links requiring updates in [research.md](research.md).

## Phase 5 · US3 — Find a passage by searching (P2)

**Acceptance:** Search for Open OnDemand and a heading unique to each companion; each matching result opens its owning document at the correct heading.

- [ ] T018 [P] [US3] Add four-document search cases in `e2e/search.spec.mjs`, including visible and accessible new-tab notice, keyboard selection, query highlighting and resolved destination. Exercise the production build’s index.
- [ ] T019 [US3] Configure canonical-only indexing in `docusaurus.config.mjs` and apply the T016 link treatment at the search results renderer under `src/theme/SearchPage/`. Preserve the query and fragment. Verify results for all four documents with T018 and check that search runs with the old site unavailable.

## Phase 6 · US4 — Retain a reading preference (P2)

**Acceptance:** Toggle dark mode with the keyboard, open a companion in another tab, reload, visit search, and switch back. The reader can reach main content on each document.

- [ ] T020 [P] [US4] Adapt theme and skip-link tests in `e2e/guide.spec.mjs` to cover all four documents and search, theme persistence across tabs/reloads, and both desktop and mobile projects. Replace superseded historical expectations as equivalent new cases land in T009, T014 and T018.
- [ ] T021 [US4] Verify the existing shared theme and main-content landmarks through `src/theme/Layout/index.jsx` and `docusaurus.config.mjs` on all routes. Fix any route-specific issues exposed by T020. Pass the tests in both themes.

## Phase 7 · Accessibility, release and recovery

- [ ] T022 Exercise [quickstart.md](quickstart.md) on a clean candidate. Run build checks, both audit gates and the Playwright/axe matrix on the built site in GitHub Actions with results attached via `.github/workflows/ci.yml`. Include open and closed tree states, search, new tabs and code contrast. Record commit and run URL.
- [ ] T023 Carry out the manual checks in [quickstart.md](quickstart.md): keyboard, touch, screen-reader hierarchy, expansion state and announcements, browser Find, print preview and grayscale. Observe a reader finding a home quota and a Hotel policy. Record results per NAV ID, remediate failures and rerun affected cases.
- [ ] T024 Rehearse fallback at the final prefix per [research.md](research.md). Record the tested artifact/revision, verify exact repository-name availability, rename and Pages permissions, protection settings, and deployment controls. Check T002, T003, T022 and T023 before scheduling the cutover.
- [ ] T025 At authorized cutover, follow [research.md](research.md) to rename the existing repository once to `TSCC-User-Guide`, update its Git remote, verify settings and deploy the tested SHA using `.github/workflows/ci.yml`. Record the deployment URL and SHA.
- [ ] T026 Verify the live core and three companions, representative links from [contracts/urls.md](contracts/urls.md), search, assets, tab behavior and retirement of the preproduction site. Record observed old-path responses and new-path headings in the release record alongside [quickstart.md](quickstart.md). If verification fails, recover at the final prefix using T024 and repeat the live checks.

## Dependencies and delivery

T001 and T004 feed T005 → T006. T007 can proceed once the final path is known. After the foundation checkpoint, T008 and T009 can run together. Deliver US1 as the first local preview. US2 builds on its four generated pages. Within US2, T014 and T015 can proceed together once their prerequisites pass. T018 (US3) and T020 (US4) can proceed alongside each other against the stable page and link contracts. Serialize edits to shared configuration and CSS. T019 needs T016; T021 needs T020 and cross-tab navigation. Finish all four stories before T022–T026. T025 and T026 run in order.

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

**Next review:** run `$speckit-analyze` against the constitution, spec, plan and this list before implementation.
