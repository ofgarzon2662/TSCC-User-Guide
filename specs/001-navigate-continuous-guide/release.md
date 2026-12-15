# TSCC guide release review

December 14, 2026 · [PR 5 and its verification runs](https://github.com/ofgarzon2662/tscc-docs/pull/5/checks)

## Evidence for the four-page candidate

| Area | What was checked |
| --- | --- |
| NAV-01, NAV-02, UX-04–06 and UX-10–15 | The build compared all 13 imported topics to the frozen inventory. All four articles retain their code, tables, links, images, text reports and heading targets subject to the reviewed exceptions. The title leads into the article. A scan of the HTML, JS, CSS and JSON found no old lead, shortcuts, source credits or retired Pages path. The manifest and imported topic snapshots retain provenance. |
| NAV-03–04 and UX-07 | Keyboard Tab moved out of the open mobile outline to an unobscured target on core and NIST. Touch emulation at 320 CSS pixels reached Storage Limitations and Quota in both themes. Selecting it closed the disclosure and focused the heading. Four empty table headers now expose Node type or Language. |
| NAV-05–07 and UX-01–03, UX-08–09 | Checked document switches, theme retention, same-page links, history, both contents layouts, search, shared branding, skip links, footer and favicon. A 320-pixel search with text doubled accepted a query and returned the expected target. At combined zoom and 200% text, the toolbar scrolls to keep its controls reachable while preserving reading space. Live URL verification is a separate step. |
| NAV-08–09 | Browser Find located the Lustre quota command with contents collapsed. Checked grayscale command distinction and black-on-white print rendering in both themes, plus code contrast, wrapping, wide output scrolling and copy behavior. |

Local tests used Node 22.23.5, the repository lockfile and Chromium. Nine unit tests and 60 desktop and mobile browser cases passed. Both full and production-only npm audits returned zero known vulnerabilities. CI independently runs a clean install and the same checks.

## Accessibility and navigation observations

The Playwright suite runs axe against the WCAG A and AA tags through 2.2, including expanded contents and populated search in both themes. The tests retain incomplete results for review. Passing these checks alone cannot establish WCAG 2.2 AA conformance.

Orca 46.1 with Chrome for Testing 159 on Ubuntu 24.04 produced speech output for heading levels 2, 3 and 4, expanded and collapsed states and the companion links’ new-tab warnings. The original current-location attribute alone was silent in this combination. After adding the current section to the active link’s accessible name, both Tab and Say All reported it in light and dark themes. These observations used Orca’s speech log with audio muted.

An independent agent used the rendered site without source access or navigation hints. From the landing page it chose Storage and data transfer and found the 100 GB home quota under Home File System Overview. Starting again it chose TSCC Hotel and found the 10,000 SU minimum under Compute Resources Available for Purchase. Each path took one click with no recorded wrong turn. This is an automated walkthrough. No human reader session was observed.

## Recovery rehearsal

The verified fallback for this cutover is source `9c9cab9b0bae5fc06b255de2cd7b40eea360ff0d`, [run 49427374118, artifact 16827935202](https://github.com/ofgarzon2662/tscc-docs/actions/runs/49427374118/artifacts/16827935202). The retrieved ZIP matched SHA-256 `4a67b63c90b658df5f47b57e60e116d8d4d9973d80c2f5aa5342d147fe2eacad`. Use the release log for the corresponding candidate and production identifiers. Reverify the artifact before reuse because Actions artifacts expire.

An isolated loopback server mounted the site at `/TSCC-User-Guide/`. Simulating a 503 and retrying the candidate restored the four documents. Separately, a simulated missing Hotel route returned 404. Switching to the extracted fallback restored the four expected H1s, one deep link per document, masthead assets and Open OnDemand search. The server rejected the old prefix. This rehearsal did not interrupt Pages. The recovery build predates the final presentation and accessibility fixes.

Repository checks found admin permission, Actions-based Pages, the required Verify docs status on main and a protected-branch deployment policy. Recheck name availability and these controls at cutover. See [the release procedure](research.md) for the sequence and [the validation steps](quickstart.md) for the public host.
