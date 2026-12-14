# Implementation plan · Reading and navigating the TSCC User Guide

**Status** Revised after maintainer review, 2026-12-14. **Branch** `codex/spec-kit-foundation`. **Input** [NAV-01–09 and UX-01–03](spec.md). The single-page reference is `1ab4bae`. The four-page preview used for visual review is `18c1d94`.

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
| Findability | Give a reader two tasks from the landing page: find the home storage quota and a Hotel policy. Record the path taken, any wrong turns, and whether they reached the right passage without prompting. Resolve misleading labels before release. |

## Security, rollback and completion

The December 3 review in `SECURITY-REVIEW.md` describes an earlier advisory snapshot. On December 14 the PR’s full npm audit reported 20 high and 14 moderate findings; the job stopped there. Dependabot separately listed two high alerts for websocket-driver. These counts come from different tools. Inspect the dependency paths, remediate with reviewed upgrades or targeted overrides, refresh the lockfile and security record, rerun full and production high-threshold audits and the entire browser suite. Keep the required check enforced. [Observed CI failure](https://github.com/ofgarzon2662/tscc-docs/actions/runs/49406306175/job/152069312634)

Keep Actions pinned, verification read-only and Pages/OIDC writes scoped to the canonical deployment job. Prepare and verify rollback at the final prefix before retiring the old name. See [release and recovery](research.md).

**Review exit:** approve content ownership and the hosting design, then derive tasks from this plan and run the cross-artifact analysis. Deployment and acceptance results belong to the subsequent implementation.
