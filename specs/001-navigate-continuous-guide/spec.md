# Reading and navigating the continuous TSCC guide

**Status** Draft for maintainer review · **Created** 2026-12-14
**Feature branch** `codex/spec-kit-foundation` · **As-built revision** [`1ab4bae`](https://github.com/ofgarzon2662/tscc-docs/tree/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06)

A researcher can read from cluster access through program policy in one document, jump to a known topic, or find it by searching. This baseline describes the published guide at the pinned revision.

## User Scenarios & Testing

### User story 1 — Read continuously and jump between topics (P1)

A researcher comparing access options needs to move between the operating guide and program descriptions without losing their place.

1. Given the guide is open at its introduction, when the reader scrolls through it, then all 13 topics appear in the contents order, including Condo, Hotel, and the NIST environment.
2. Given the reader has opened the guide, when they activate **TSCC Hotel** in **On this page**, then the Hotel heading is the destination, the address ends in `#hotel`, and the same document stays open. Using Back returns to the preceding guide address.
3. Given a reader navigating with a keyboard, when they tab from the start, then they can reach and activate **Skip to main content**. On mobile they can expand **On this page** with Enter and activate the Hotel link.
4. Given a 320-pixel-wide viewport, when the reader opens the storage subsection or job submission section, then the document fits the viewport without page-wide horizontal scrolling.

### User story 2 — Follow a shared or saved address (P1)

A researcher returning from an older training handout needs its bookmark to open the relevant passage.

1. Given another reader shares the guide address ending in `#hotel`, when the recipient opens it, then the destination is the TSCC Hotel heading.
2. Given any of the 13 former topic addresses, when opened without a fragment, then the reader arrives at that topic in the continuous guide.
3. Given the old bookmark `system/#technical-summary`, when opened, then it resolves to `#guide-system-technical-summary` and the heading reads **Technical Summary**.

### User story 3 — Find a topic by name (P2)

Given a reader who knows the service name but not its location, when they enter **Open OnDemand** in **Search documentation** and press Enter, then a search results page offers a matching section. Activating that result opens the guide at the **Open OnDemand** heading.

### User story 4 — Keep a reading preference (P2)

Given a fresh visit in light mode, when the reader activates the theme switch with Enter, then the guide changes to dark mode. Reloading and opening the search page retain dark mode. Activating the switch again restores light mode.

### Edge cases

- A former topic address with an unrecognized fragment returns the reader to the corresponding topic heading. For example, `system/#missing-heading` resolves to `#system`.
- With browser scripting disabled, an old subsection address offers the containing topic as its destination. This describes the redirect only.
- A wide table or command example may need its own horizontal scrolling area. The narrow-screen criterion applies to the page as a whole.

## Requirements

### Functional requirements

| ID | Reader-facing requirement | Acceptance scenario |
| --- | --- | --- |
| FR-001 | When a reader opens the guide, all 13 topics shall be readable in one document and listed in its contents. | Story 1.1 |
| FR-002 | When a reader follows a contents link, the guide shall navigate within the document and expose a shareable section address. | Stories 1.2 and 2.1 |
| FR-003 | Keyboard users shall be able to skip to the main content and select a topic using the contents, including the mobile disclosure. | Story 1.3 |
| FR-004 | At 320 pixels wide, the tested storage and job submission destinations shall fit the page width. | Story 1.4 |
| FR-005 | When a reader opens a former topic address, the guide shall honor a mapped subsection when scripting is available and otherwise provide the containing topic as the fallback. | Story 2.2–2.3 and redirect edge cases |
| FR-006 | When a reader searches the local guide for a documented service, selecting its matching section result shall open that section. | Story 3 |
| FR-007 | A reader shall be able to switch between light and dark with the keyboard and retain the selected mode across reload and navigation to search. | Story 4 |

## Success Criteria

- A reader can reach all 13 topics by scrolling one document and use a keyboard to jump to Hotel on desktop and mobile.
- All 13 former topic addresses lead to their matching topics. The Technical Summary bookmark reaches its subsection, and an unknown fragment on the former system page still reaches System.
- One search for **Open OnDemand** followed by selection of the matching result reaches the named guide heading.
- Both narrow-screen examples fit at 320 pixels. A dark-mode reader can reload, search, and switch back to light.

## Assumptions

Bookmark examples are relative to the published guide root. Local search covers guide content. External portals, policy documents, changes to cluster operations, search ranking guarantees, and new navigation features are outside this baseline.

## Evidence at the pinned revision

| Requirements | Implementation | Verification evidence and limits |
| --- | --- | --- |
| FR-001–004 | [Topic inventory](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/src/guide-sections.mjs), [guide assembly](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/scripts/assemble-guide.mjs), [contents navigation](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/src/components/GuideContents.jsx) | [Keyboard navigation](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L36), [narrow layout](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L76), and [13-section count and job example](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L86). Full topic order and the shareable Hotel target are also evidenced by the inventory and assembly. |
| FR-005 | [Bookmark mapping](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/scripts/assemble-guide.mjs), [redirect behavior](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/scripts/write-guide-redirects.mjs) | [All former topic addresses](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L29) and [Technical Summary bookmark](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L126). Unknown-fragment and scripting-disabled fallbacks were confirmed by source inspection only. |
| FR-006 | [Search control](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/src/theme/SearchBar/index.jsx), [local search configuration](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/docusaurus.config.mjs) | [Search, select a result, and reach its heading](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L60). |
| FR-007 | [Theme configuration](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/docusaurus.config.mjs) | [Keyboard toggle, reload, and search-page persistence](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L109). |

The [archived CI run for this revision](https://github.com/ofgarzon2662/tscc-docs/actions/runs/47412572220/job/145319715897) records 42 passing browser tests on December 4, 2026. That suite includes accessibility scans on sampled pages and states. Full WCAG conformance and usability across assistive technologies remain unverified by this evidence.
