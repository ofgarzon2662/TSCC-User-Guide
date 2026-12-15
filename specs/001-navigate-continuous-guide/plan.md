# Implementation plan · Reading and navigating the TSCC User Guide

**Status** Revised after maintainer review, 2026-12-14. **Branch** `codex/spec-kit-foundation`. **Input** [NAV-01–09 and UX-01–15](spec.md). The single-page reference is `1ab4bae`. The four-page reviews used `18c1d94` and `073f1e2`.

## Summary

Publish four readable documents on the existing host. The core guide owns ten technical topics. Condo and Hotel use a single-column article. The core and NIST documents also display their local outline. The sidebar follows the headings and can collapse independently of the article. The first editorial review is the [content map](content-map.md). Inspect where storage, Slurm examples, and program policy sit in the tree, then review the [URL contract](contracts/urls.md) before changing the generator.

## Technical context and project structure

Keep Docusaurus classic, React, the existing local search plugin, and the Node runtime pinned in `.nvmrc`. The current checkout specifies Docusaurus 3.10.2, React 19.3.1 and Node 22.23.5. Treat those as the starting inventory. Resolve the release audit before selecting the implementation lockfile. The inputs are reviewed MDX, local assets, and the source manifest. The outputs are four static documents, their assets and a local search index. Use the same four built documents on mobile and desktop. No database or service login is needed.

| Area | Proposed design and affected files |
| --- | --- |
| Content and assembly | Keep `docs/*.mdx` as editable sources. Extend `src/guide-sections.mjs` and `scripts/assemble-guide.mjs` with document ownership, reviewed parentage and stable IDs. Emit four documents and their outline and migration metadata in a clean generated directory. Preserve the hardware SVG substitution. Keep raw import and publication separate. |
| Contents and focus | Extend `src/components/GuideContents.jsx` into nested lists of heading links with separate, named disclosure buttons. Display branch lines and indentation, expose expanded state, and mark the current item with a non-color cue and `aria-current="location"`. Synchronize the active item on initial hash, activation, Back/Forward and scrolling. Scrolling must not add history entries or move focus. Move focus to the heading on deliberate navigation. On mobile close the overall disclosure after selection. |
| Internal navigation | Resolve destinations by document and anchor before rendering. Same-document links use native hashes. Named links to a different documentation page display a compact new-window icon and expose the warning in the accessible name and use an ordinary new-tab link with opener isolation. Cover navbar, prose, companion return links and search results. Preserve modifier keys, copy-link behavior. |
| Search and themes | Keep one local index for the four canonical documents. Index only canonical guide content. Inspect the installed search theme’s result renderer: it currently renders results inside `SearchPage`, separately from `src/theme/SearchBar`. Apply the common cross-document link policy at the rendered result link, preserve query highlighting and ensure destinations include owning page and heading. Verify shared light/dark preference, masthead and skip landmarks on every page. |
| Readability | In `src/css/custom.css`, move the 75ch width cap from the whole reading column to paragraphs and prose lists. Permit the article grid to shrink; full-width tables, code examples and figures can use remaining space. Handle code blocks nested in list items explicitly. Inventory sentence-introduced commands across all four documents and place each below its instruction. Include the Lustre quota and access-guide SSH examples; keep short command references inline. Preserve command text, whitespace, tables and captions. Use Blue on Sand and Magenta on Black per NAV-08. Limit colored syntax in long scripts to commands and key tokens; verify neutral comments as well. Prefer semantic code and existing rendering facilities. Keep content visible for Find and print. |
| Paths and release | Build and verify one canonical artifact under the exact base. Update Docusaurus, route inventory, build checks, Playwright, source links and workflow settings. Retire the old-prefix redirect generator in production. Rename the existing repository once at cutover. See [hosting and rollback](research.md) and the [URL contract](contracts/urls.md). |

## Constitution check

| Principle | Before design | After design |
| --- | --- | --- |
| Source fidelity | Pass in scope. The source snapshot and manifest are the editorial baseline. | Pass in design. Account for each source range, compare normalized content and exact command text, and review changed heading relationships. Escalate a policy discrepancy to its owner. |
| Four addressable documents | Pass under Constitution v3.0.0. | The four documents are searchable and shareable. Maintained references move at launch under the one-time exception for the preproduction prefix. Future production bookmarks remain supported. |
| Accessible and branded | Pass in scope. The spec names the reader journeys and WCAG target. | Pass in design. Native links, nested lists, distinct focus and active states, explicit tab warnings, both themes, manual assistive technology checks and axe cover the design. |
| Verify before publishing | Pass in scope. Public documentation uses static hosting. | Design satisfies the gate. Release is currently blocked by the existing dependency audit. Verification and staged publication are separate checkpoints. |
| Specify before changing | Pass in scope. NAV-01–09 precede implementation. | Pass in design. Use the matrix below to carry each requirement into tasks and evidence. Historical FRs apply to the earlier site. |

## Delivery sequence and dependencies

1. **Confirm ownership and retirement.** Review the content map, inventory incoming references and apply the approved preproduction exception. Confirm rename permissions and availability of the final name.
2. **Build the four documents locally.** Produce one canonical artifact with its search index. Validate destination ownership and replacement links against the [content model](data-model.md). Configure the candidate pipeline and its route checks before assembly: skip the legacy stub writer for this build and verify the final on-disk HTML for all four documents. Migrate each obsolete browser assertion in the increment that changes its promised behavior.
3. **Apply navigation and reading styles.** Display the approved outline on the core and NIST pages, apply scoped link behavior, style prose and code, then exercise mobile and desktop journeys. Dependency remediation can proceed independently unless an upgrade changes rendering or search behavior.
4. **Cut over once.** Pass the [acceptance checks](quickstart.md) on the new base before the rename. Follow the [release sequence](research.md) to rename, publish and verify; retire the temporary address in that same cutover.

## Visual revision in PR #5

Extend the existing shared header, link component, document model and reading styles. Keep the two official brand assets local. Use the document model to choose a one-column article or an article with contents. Apply the same accessible icon to links in the header, article and search. Correct the inline flow of the shared indirect-costs sentence at the migration boundary, with a regression case for the final paragraph.

The visual reference uses a compact full-width title band, a common left edge for headings and body text, and a quiet sand panel to the right of the article. Use those relationships on wide screens. Place the mobile contents disclosure before the article. Preserve the shared theme control, local search, visible focus and bounded line length. The maintainer reviews representative screenshots against the official site to judge the final visual result.

## Reading and navigation follow-up

Use the existing document model for the three access group headings and the order of their children. The article and nested navigation derive from the same outline. New structural headings have their own IDs and preserve all historical targets. Keep the eight access titles and the two platform instructions in their existing order. Differentiate heading levels in shared styles and replace boxed controls with directional chevrons. Track the active article heading independently of expansion. Apply the current-location marker to its nearest visible ancestor while its branch is collapsed.

Keep the original migration inventory and images as provenance. Use reviewed text transcriptions in place of five terminal screenshots at their existing positions, with exact output checks independent of the original image count. Limit SSH whitespace repair to the two general-use commands. Validate the new text explicitly, then verify the surrounding prose against the original baseline. These reviewed substitutions supersede the visual image count at T009.

Keep the blue title band, including the H1 and any context line, in normal article flow at the top of every document. Pin only the shared masthead and toolbar. Measure the pinned rows to position heading targets, mobile disclosures, focus and the desktop contents panel. Retain both rows at 568 × 320 CSS pixels. If the compact header would consume the reading area at high zoom, allow the logo row to scroll away and adjust the offsets. Preserve both marks at the page start. Keep one Back to top control in the pinned toolbar. Reproduce the official footer through the Docusaurus footer override, local assets and ordinary links. Preserve TSCC support and repository access. No change to the publication workflow.

Serve the unmodified [official SDSC 180 × 180 icon](https://www.sdsc.edu/_files/images/apple-touch-icon.png) locally as `img/brand/sdsc-tab.png` through the shared Docusaurus `favicon` setting. Its white background keeps the navy mark visible even when the browser color preference differs from the actual tab color.

During assembly, match only the two affected passages in `account` and `submit-jobs`. End each introduction with a colon and remove the isolated period after `$ man sreport` and colon after `$ top`. Verify those two substitutions explicitly before comparing the remaining prose with the frozen baseline. Leave imported sources and reference fixtures unchanged.

During assembly, unwrap the three backtick-quoted code elements in `account` and `access` so their contents render as inline code. Remove eight empty code elements across `account`, `software` and `submit-jobs`, including any paragraph or emphasis wrapper left empty. After the UX-05 repair, replace each U+00A0 with one U+0020 only in displayed `.command-line` examples, including indented continuations. Review other spacing separately under UX-14.

Limit UX-12 to three wording changes in the paragraph immediately below the [first account report](../../docs/terminal/TSCC_CLIENT_12.txt). Its dates bound the usage period. The ratio `8923 / 18005006 × 100` is approximately `0.049558%`, while the report displays `0.049%`. Attribute the displayed figure to the report without recalculating the published value. Correct the spelling of “remaining”. Verify each change separately before comparing all other text with the frozen baseline.

Scope UX-13 to the Linux or Mac passage in `access`. Treat the parenthetical permissions example as an inline reference under NAV-09 and keep its closing punctuation attached. Join the two fragments of the control socket path into one inline code element. Trim only the imported padding around the introductory file path and the separate SSH command. Verify these repairs against the unchanged source and baseline.

For UX-14, scan every rendered article and compare flagged passages with the imported sources. Check text across inline element boundaries, punctuation beside links or code, empty or break-only wrappers, and accidental breaks around labels. Inspect the browser layout for punctuation stranded by wrapping. Repair confirmed defects in assembly or shared styles. Keep deliberate label breaks, literal placeholders, meaningful ellipses, command continuations, output spacing and bookmark targets. Verify each substitution against the unchanged sources and fixtures. Avoid blanket whitespace changes in technical examples.

For T044, restrict assembly changes to the five reviewed job submission examples and the Linux or Mac SSH configuration. Remove the imported single-space indentation and stray argument gaps, restore the GPU and OpenMP directive line breaks, and align the five SSH properties under their host. The sole non-whitespace change in these examples restores the missing `#` in the OpenMP script’s first line, `#!/bin/bash`, consistent with [Slurm’s batch script validation](https://github.com/SchedMD/slurm/blob/master/src/sbatch/sbatch.c#L661-L670). Compare each copied example with an independently reviewed, character-for-character expectation. Retain the original MDX, screenshots and baseline fixtures.

For UX-15 remove the lead and common-task navigation in `docs/index.mdx` and retire their styles. Suppress only the generated source credit at the end of each section during assembly. Keep imported snapshots and the manifest intact. Label the four blank leading headers for assistive technology. Compare the remaining text, data and anchors to the frozen inventory. Close the mobile disclosure on focus exit and let narrow search controls wrap with enlarged text. Bound the pinned toolbar to half the viewport when even the controls cannot fit. Keep aria-current and include the location in the active link’s accessible name for readers that skip the state during continuous reading.

## Verification matrix

| Requirement | Evidence needed before release |
| --- | --- |
| NAV-01 | Compare all source blocks to the map, verify exact code and table data, meaningful heading levels, unique IDs and tree order. Compare normalized text and asset counts plus hashes per owning source. Track approved markup changes separately, including inline-to-block promotion that changes the old count of preformatted blocks. |
| NAV-02 | In a real browser collapse the outline, find the Lustre command via browser Find and locate it in print preview. In CI check content remains rendered and visible under print media. |
| NAV-03–04 | On desktop, deep-link to a storage child, inspect ancestor expansion and navigate Back. At 320 pixels use keyboard and touch, test focus on selection and visible branch/current indicators in both themes. Run axe with the tree open and closed. Manually inspect announcements with a screen reader. |
| NAV-05 | For same-page jumps assert the tab count is stable. For each cross-document entry point assert accessible advance notice, one new tab, correct title and canonical destination, and preserved focus or position on return. |
| NAV-06 | Check all replacement URLs in the migration inventory. On the live host verify the four canonical documents, assets, search and bookmark targets. Check the old path no longer serves a production guide. |
| NAV-07 | Search for Open OnDemand and a heading unique to each companion. Follow results to their owning documents, check skip links on each and persistent theme in a new tab and after reload. |
| NAV-08–09 | Check computed contrast of every styled code token against its surface (at least 4.5:1), grayscale recognition, exact copy text and indentation. At desktop widths measure the prose cap and available width for technical blocks. At 320 pixels check page width and local scrolling. |
| UX-01–03 | Check the two actual logo images, their aspect ratios, light/dark visibility and mobile fit. Check the four-way sidebar matrix and single-column geometry, the MTDC paragraph and its punctuation, and visual results at phone and desktop widths. Compare representative screenshots with the official guide. |
| UX-04–06 | Compare five text outputs with the reference images, assert the literal SSH lines and CUI example, and verify the access heading tree, keyboard disclosures, fragment entry and existing IDs. |
| UX-07–08 | Inspect desktop, narrow and landscape scroll positions. Exercise heading selection, search, footer destination groups, print, keyboard return and axe in both themes. |
| UX-09 | Test both browser color preferences on all four documents and search. Confirm a single unconditional icon at the project base path and compare its served bytes with the official SHA-256 hash. |
| UX-10 | Check both introductions and the absence of stray punctuation after the examples. Confirm `and/or`, all three command strings, the output and meaningful ellipses remain intact. |
| UX-11 | Check all three inline values and the exact copied allocation command. Inspect the rendered articles for leaked code tags, empty code elements and empty wrappers. Compare the affected command lines with the expected one-for-one space substitutions, including indentation. Check arguments, placeholders and surrounding text against the source. |
| UX-12 | Compare the explanation to the dated `user_13` row. Check the period, displayed percentage, spelling and account bookmark mapping from `#cwos` to `#guide-account-cwos` at `18005006 − 8923 = 17996083`. Confirm all numbers, instructions and the job charge example are unchanged. |
| UX-13 | Check both paths and both commands by exact text in the production build and by copying in the browser. At 320 CSS pixels, check the intact socket path, attached punctuation, single SSH line and absence of page overflow. Compare configuration values, `MaxSessions` and surrounding wording with the baseline, allowing the indentation specified in T044. |
| UX-14 | Automate checks for markup leaks, empty elements, accidental spacing, broken inline text and detached punctuation across all four articles. Verify copy text and source fidelity. Inspect representative passages on each page at 320 CSS pixels and desktop width in both themes, including line wraps and page overflow. |
| UX-15 | Check all four articles, the index, the direct transition from title to content, the unchanged destinations, table header names, Tab exit on core and NIST, and typed search at 200% text. |
| Findability | Give a reader two tasks from the landing page: find the home storage quota and a Hotel policy. Record the path taken, any wrong turns, and whether they reached the right passage without prompting. Resolve misleading labels before release. |

## Security, rollback and completion

On December 14 the earlier PR run stopped at the full audit with 20 high and 14 moderate findings. The separate local review of the previous lockfile recorded 19 high findings in the full audit and 20 in production. See [the December 14 security review](../../SECURITY-REVIEW.md) for the reviewed overrides and clean installation. Both high-threshold audits remain required in CI. [Observed CI failure](https://github.com/ofgarzon2662/tscc-docs/actions/runs/49406306175/job/152069312634)

Keep Actions pinned, verification read-only and Pages/OIDC writes scoped to the canonical deployment job. Prepare and verify rollback at the final prefix before retiring the old name. See [release and recovery](research.md).

Track verification, release and recovery evidence against [the tasks](tasks.md).
