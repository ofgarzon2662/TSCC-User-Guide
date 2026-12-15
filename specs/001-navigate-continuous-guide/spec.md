# Reading and navigating the TSCC User Guide

**Status** Proposed navigation revision for maintainer review · **Updated** 2026-12-14

## Proposed reader experience

On entry, show the core guide as a continuous article with its text, commands, examples, and warnings visible. Readers can skim headings, read a procedure in sequence, use browser Find, or print it without opening panels. Use expandable branches in the sidebar to give readers an overview and let them choose how much detail to see. This design follows guidance on hidden content and accessible disclosure navigation. [GOV.UK accordion guidance](https://design-system.service.gov.uk/components/accordion/) · [W3C disclosure navigation example](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)

### Content analysis and boundaries

Before rearranging the material, inventory every existing heading and content block across the guide and three companions. For each, record its source location, destination page, proposed heading path, and existing bookmark destinations. Read the surrounding material to decide where a topic starts and ends. A change in task, subject, or prerequisite can justify a section boundary. Keep procedures in execution order and keep warnings, examples, tables, figures, and captions with the passages they qualify.

Use one descriptive page title, then headings for topics, sections, and subsections according to their relationship. Nest a heading exactly one level below its parent. Treat a descriptive subtitle as introductory text unless it introduces a distinct section. Use the source terminology for labels and keep the substantive wording, commands, values, and policy statements intact. Record unclear placements for editorial review. For example, in the storage material, “Storage Limitations and Quota” describes the home file system and belongs beneath its heading. “Parallel Lustre File System” introduces a sibling storage subject. Confirm the complete outline against the source before building it.

### Address and page ownership

Use the current host with the case-sensitive public base path `/TSCC-User-Guide/`. The core guide occupies that address. Publish the full TSCC Condo, TSCC Hotel, and TSCC NIST 800-171 Compliant Environment content on standalone pages at `condo/`, `hotel/`, and `nist-800-171/` under that base. Give each its own page title, section addresses, and link back to the guide. Keep operational examples involving those programs with the core procedures they explain. Label the three companion destinations separately from the core guide’s “On this page” tree.

### Requirements and acceptance scenarios for the proposed change

| ID | Required behavior | How a reader or reviewer verifies it |
| --- | --- | --- |
| NAV-01 | Each source block has an owning page and a logical heading path. The text outline and navigation tree agree on labels, order, and nesting. | Compare the proposed map to all four source documents. Account for every block, check commands and tables against the source, and trace a storage quota and a Slurm example from their parent topics to the corresponding passages. |
| NAV-02 | All reading content on the current page is visible on entry. Opening or closing a navigation branch only changes the outline. | With every sidebar branch closed, find a command in a nested subsection using browser Find, scroll to its surrounding instructions, and locate it in print preview. |
| NAV-03 | The core and NIST pages have an “On this page” sidebar and mobile disclosure. Condo and Hotel use a single reading column with shareable heading anchors. On pages with an outline, the sidebar displays a graphical hierarchy using indentation, visible branch guides, and expand/collapse indicators. Show top-level topics initially and reveal the active heading’s ancestors on arrival at a deep link. Mark the current location using a visible cue in addition to color. | Open a storage subsection directly. Identify its topic, parent, and current heading in both themes. Expand another branch without navigating. Select a heading and verify that its shareable address and active marker follow the selection. |
| NAV-04 | The same hierarchy is usable by keyboard, touch, and screen reader. Expansion and navigation are distinct actions. On narrow screens a labeled contents control opens the outline on demand. | At 320 pixels wide, open contents, expand a branch, and select a subsection. Verify readable text, visible focus at the destination, and no page-wide sideways scrolling. With a screen reader, verify nested levels, link names, current location, and expanded state. |
| NAV-05 | A link to a different document opens a new tab. Show a small new-window icon beside the destination and include “opens in new tab” in its accessible name. Keep the visible link label to the destination name. Links within the current page navigate in the same tab. | From a subsection, open each companion by keyboard and pointer. Confirm its own title and canonical address in the new tab. Close it and resume at the original guide position. Follow an in-page heading and confirm the tab count stays the same. Apply the cross-page rule also to links back to the guide and search-result links to another document. |
| NAV-06 | Publish the core guide and three companions exclusively under `/TSCC-User-Guide/`. Retire the preproduction `/tscc-docs/` address at launch. Update maintained references using the migration map and preserve stable canonical section addresses. | Open the four final URLs directly. Follow a migrated Technical Summary bookmark and a subsection on each companion using its replacement URL. Confirm that site navigation, assets and search work with the old project unavailable. |
| NAV-07 | Preserve local search across all four documents, keyboard access to main content, and theme choice across the guide and companions. | Search for Open OnDemand and a companion-page heading, activate each matching result, and verify the destination. In dark mode open Hotel, reload, and check that dark mode persists. Exercise the skip link on each document. |
| NAV-08 | Across the guide and companions, distinguish inline commands and code examples from prose with a brand-colored foreground and a monospace face. In light mode use UC San Diego Blue (`#00629B`) on Sand (`#F5F0E6`). In dark mode use Magenta (`#D462AD`) on Black (`#000000`) for commands and key syntax. Keep long scripts readable with neutral text for the remaining lines. | Inspect an inline shell command and a multiline Slurm example in both themes. Verify every code text color, including comments, reaches 4.5:1 contrast against its rendered background. Check that code remains recognizable in grayscale and copying the example preserves its text and indentation. |
| NAV-09 | On the guide and companion pages, left-align paragraphs and lists with a ragged right edge. Use a desktop prose measure of approximately `75ch` and let it shrink with the viewport. Give code blocks, tables, and diagrams access to the full article width beside the sidebar. Keep short command references inline. Place complete commands introduced by a sentence in their own block directly below the instruction. | On desktop, inspect the Lustre quota instruction. The reference to `lfs` stays inline and the example command starts on its own line. Copy the command and compare its arguments and path with the source. At a 320-pixel viewport, prose reflows, the command retains its line breaks, and any horizontal scrolling stays inside the code block. Verify that wide tables and diagrams fit or scroll locally and the page itself has no horizontal overflow. |

### Visual design revision from the PR preview

At revision `18c1d94` all four documents used a boxed contents tree, document links repeated a parenthetical warning, and the imported indirect-costs passage placed its period on a separate line. The maintainer selected the [official TSCC guide](https://www.sdsc.edu/systems/tscc/user_guide.html) as the visual reference.

| ID | Reader outcome | Acceptance |
| --- | --- | --- |
| UX-01 | Recognize SDSC and HSDSC immediately on the core guide, each companion and search. | The white masthead shows the original spelled-out SDSC wordmark and UC San Diego HSDSC lockup with intrinsic proportions and clear space. Both remain visible in both themes at desktop and 320 CSS pixels. Each mark is at least 150 CSS pixels wide and has at least one cap height of clear space (the SDSC “S” and UC San Diego “U”). [SDSC brand guide](https://www.sdsc.edu/about/brand.html) · [HSDSC logo usage](https://hsdsc.ucsd.edu/logo-usage-guide.html) · [UC San Diego digital guidance](https://brand.ucsd.edu/using-the-brand/web-and-digital/index.html) |
| UX-02 | Scan the page title, switch documents and find the first section without navigating several competing panels. | Align the masthead, document navigation and reading area to a shared desktop grid. Use navy headings, a restrained gold accent, and whitespace to distinguish title, topic and subsection. Preserve the approximately 75ch prose measure. Condo and Hotel reserve no sidebar gutter. On the core and NIST pages, distinguish branch controls, child topics and the current location. Review the rendered result at desktop and phone sizes in both themes. |
| UX-03 | Read the indirect-costs instruction as one sentence. | On NIST and the two companion pages that repeat the passage, the linked “modified total direct costs (MTDC)” and its final period belong to the same paragraph as the instruction. Wrapping at narrow widths keeps the period with the closing parenthesis. Preserve the link, wording and policy. |

### Reading and navigation review at `073f1e2`

The review found eight peer headings under access, five terminal screenshots, a line break splitting the SSH destination, and a header that could scroll out of view. These criteria refine NAV-01–05 and NAV-08–09. Preserve all existing section links. UX-12 and UX-13 specify the approved wording changes.

| ID | Reader outcome | Acceptance |
| --- | --- | --- |
| UX-04 | Read, find and copy terminal output. | The four account reports and the Hotel partition example use selectable, preformatted text matching the source images, with all dates, values, labels, rows and columns intact. At 320 CSS pixels only the example scrolls sideways. The hardware diagram and three PuTTY illustrations remain images. |
| UX-05 | Copy each general-use SSH example as one complete line. | Each of the two commands occupies one line, with the hostname adjacent to the first command’s @ sign. Preserve the username placeholder, login host, second form and separate CUI example. |
| UX-06 | Identify the current topic, group and subsection from the page and contents tree. | Under “Get access and sign in”, group the two policies, three account options and two sign-in methods. Keep multiplexing and its operating systems together. Preserve source order, heading anchors and prose. Use distinct heading sizes, weights, spacing and consistent indentation on all pages. Use simple unboxed chevrons, distinct open and closed states, a visible keyboard focus indicator and at least 24 CSS pixels per control. When a collapsed branch hides the current heading, mark its nearest visible ancestor. Restore the heading’s marker when it becomes visible again. |
| UX-07 | Keep the masthead and toolbar in reach and let the page title scroll with the article. | On each document, the blue band with the H1 and any context line appears at the page start and scrolls out of view with the article. Keep the logo row and toolbar pinned on desktop, phones and at 568 × 320 CSS pixels in landscape. Where the masthead would leave no reading space, such as 320 × 256 CSS pixels at high zoom, show both marks intact at the top and allow the logo row to scroll away. Navigation, search, theme and Back to top stay visible throughout. If enlarged text makes the toolbar alone taller than half the viewport, let its controls scroll inside that pinned space so the article stays reachable. Heading targets, keyboard focus and mobile contents stay clear of pinned rows. From the footer, activate Back to top by keyboard to return to the title. Print the article without repeated controls. |
| UX-08 | Reach the same institutional resources as the [official TSCC guide](https://www.sdsc.edu/systems/tscc/user_guide.html). | The shared footer includes the navy services, social and news area and the sand contact and legal area with SDSC and UC San Diego marks and the giving link. Match the official destinations, support keyboard and screen-reader use, and fit phone and desktop widths in both themes. |
| UX-09 | Recognize the guide on light and dark browser tabs. | Open the guide, each companion and search directly. Each tab shows the same navy SDSC mark on a solid white background, regardless of browser color preference or article theme. |
| UX-10 | Read a command and its introduction without stray punctuation. | In **Account and usage**, the introduction ends in `start and end see:` before `$ tscc_client -h`, `and/or` and `$ man sreport`. In **Submit and monitor jobs**, the introduction ends in `simply type:` before `$ top`. No standalone period or colon follows either example. Preserve the wording, copyable commands, sample output and meaningful ellipses. |
| UX-11 | Read and copy examples without visible markup, empty code badges or nonbreaking spaces in displayed commands. | The inline references display only `tscc_client`, `tscc_client.sh` and `Host tscc` in their respective passages. No empty badges or blank paragraphs interrupt the instructions. Copying `$ tscc_client -A <account>` yields an ordinary space after `-A` and preserves the angle brackets. Each pasted nonbreaking space in a displayed command becomes one ordinary space. Preserve indentation, arguments, placeholders and the surrounding prose. |
| UX-12 | Interpret the first Account/User report using its reporting period and displayed values. | In the explanation below the first report, replace “up until now” with a reference to the reporting period, attribute `0.049%` for `user_13` to the report’s display and correct “remainins” to “remaining”. Preserve every number, the account bookmark mapping from `#cwos` to `#guide-account-cwos`, instructions, job charge example and all other account wording. |
| UX-13 | Read and copy the Linux or Mac multiplexing instructions without broken paths or punctuation. | Show `~/.ssh/config` without leading space. Keep the parenthetical example inline as (i.e., `chmod 600 ~/.ssh/config`). The closing parenthesis and period stay with the command, outside its copyable text. Allow a line break before the single intact path `~/.ssh/%r@%h:%p`. Display `$ ssh tscc` alone on one line without surrounding whitespace. Explain that the first `ssh tscc` creates a local socket in `~/.ssh/`. Keep the literal `ControlPath` template and explain that OpenSSH supplies the remote username, hostname and port for `%r`, `%h` and `%p`. Describe `MaxSessions` as the server limit on concurrent sessions per connection, with 10 as the OpenSSH default. Preserve all configuration values, commands and wording outside the socket explanation. See UX-14 for indentation. |
| UX-14 | Read and copy content throughout the core guide, Condo, Hotel and NIST without formatting artifacts. | Review every article, including headings, labels, paragraphs, lists, tables, captions, inline code, commands and output. Repair stray spaces, broken inline formatting, empty labels or code badges, accidental blank lines and visible formatting markup. Keep punctuation with its text as lines wrap, including after links and code. Preserve intentional breaks, indentation, terminal columns, examples, operational meaning, section IDs and all article wording outside UX-12 and UX-13. UX-15 covers navigation and missing accessible labels. |
| UX-15 | Start reading at the first topic. Keep navigation and search usable at high zoom. | Below the title band go straight to the layout with the contents and first topic. Omit the introductory paragraph, three common-task shortcuts and every repeated source credit from pages and search. Keep all destinations, operational links and the migration manifest. Name the four blank table headers for assistive technology. At 320 CSS pixels and 200% text, keep search usable. When focus leaves the open mobile outline, the next control must be visible. Announce the current section on focus and during continuous reading. |

**UX-14 technical examples.** The four top-level lines of `tensorflowtest.py` start at the left margin. Hotel shell examples have no imported left padding or stray gaps between invocation arguments. The GPU job’s first directive starts on the line after `#!/bin/bash`. The OpenMP script begins with `#!/bin/bash`, restoring the missing leading `#`. Its output directive starts on its own line after the job-name comment. In the Linux or Mac configuration, `Host tscc` directly precedes five consistently indented properties. Preserve options, quoted strings, comments and intentional separators.

The proposed color pairs use the [UC San Diego digital palette](https://brand.ucsd.edu/visual-brand/color/index.html). Calculated text contrast is 5.74:1 for Blue on Sand and 6.15:1 for Magenta on Black.

**Verification before release.** Exercise the proposed journeys on desktop and mobile, in light and dark themes, with Playwright and axe. Directly inspect heading relationships, reading order, screen-reader announcements, and the new-tab warning. Evaluate findability by asking a reader to locate a home storage quota and a Hotel policy from the landing page and observing which branch or page they choose. Record results against NAV-01 through NAV-09 and UX-01 through UX-15.

**Constitution alignment.** [Principle 2 of Constitution v3.0.0](../../.specify/memory/constitution.md#principles) records the approved one-time exception for retiring the preproduction prefix. NAV-06 migrates maintained references at launch and preserves production bookmark continuity thereafter.

## Historical baseline at revision 1ab4bae

The following stories, FR identifiers, success criteria, and evidence describe the earlier deployment. NAV-01 through NAV-09 above govern the proposed revision wherever the two differ.

### User Scenarios & Testing

#### User story 1 — Read continuously and jump between topics (P1)

A researcher comparing access options needs to move between the operating guide and program descriptions without losing their place.

1. Given the guide is open at its introduction, when the reader scrolls through it, then all 13 topics appear in the contents order, including Condo, Hotel, and the NIST environment.
2. Given the reader has opened the guide, when they activate **TSCC Hotel** in **On this page**, then the Hotel heading is the destination, the address ends in `#hotel`, and the same document stays open. Using Back returns to the preceding guide address.
3. Given a reader navigating with a keyboard, when they tab from the start, then they can reach and activate **Skip to main content**. On mobile they can expand **On this page** with Enter and activate the Hotel link.
4. Given a 320-pixel-wide viewport, when the reader opens the storage subsection or job submission section, then the document fits the viewport without page-wide horizontal scrolling.

#### User story 2 — Follow a shared or saved address (P1)

A researcher returning from an older training handout needs its bookmark to open the relevant passage.

1. Given another reader shares the guide address ending in `#hotel`, when the recipient opens it, then the destination is the TSCC Hotel heading.
2. Given any of the 13 former topic addresses, when opened without a fragment, then the reader arrives at that topic in the continuous guide.
3. Given the old bookmark `system/#technical-summary`, when opened, then it resolves to `#guide-system-technical-summary` and the heading reads **Technical Summary**.

#### User story 3 — Find a topic by name (P2)

Given a reader who knows the service name but not its location, when they enter **Open OnDemand** in **Search documentation** and press Enter, then a search results page offers a matching section. Activating that result opens the guide at the **Open OnDemand** heading.

#### User story 4 — Keep a reading preference (P2)

Given a fresh visit in light mode, when the reader activates the theme switch with Enter, then the guide changes to dark mode. Reloading and opening the search page retain dark mode. Activating the switch again restores light mode.

#### Edge cases

- A former topic address with an unrecognized fragment returns the reader to the corresponding topic heading. For example, `system/#missing-heading` resolves to `#system`.
- With browser scripting disabled, an old subsection address offers the containing topic as its destination. This describes the redirect only.
- A wide table or command example may need its own horizontal scrolling area. The narrow-screen criterion applies to the page as a whole.

### Requirements

#### Functional requirements

| ID | Reader-facing requirement | Acceptance scenario |
| --- | --- | --- |
| FR-001 | When a reader opens the guide, all 13 topics shall be readable in one document and listed in its contents. | Story 1.1 |
| FR-002 | When a reader follows a contents link, the guide shall navigate within the document and expose a shareable section address. | Stories 1.2 and 2.1 |
| FR-003 | Keyboard users shall be able to skip to the main content and select a topic using the contents, including the mobile disclosure. | Story 1.3 |
| FR-004 | At 320 pixels wide, the tested storage and job submission destinations shall fit the page width. | Story 1.4 |
| FR-005 | When a reader opens a former topic address, the guide shall honor a mapped subsection when scripting is available and otherwise provide the containing topic as the fallback. | Story 2.2–2.3 and redirect edge cases |
| FR-006 | When a reader searches the local guide for a documented service, selecting its matching section result shall open that section. | Story 3 |
| FR-007 | A reader shall be able to switch between light and dark with the keyboard and retain the selected mode across reload and navigation to search. | Story 4 |

### Success Criteria

- A reader can reach all 13 topics by scrolling one document and use a keyboard to jump to Hotel on desktop and mobile.
- All 13 former topic addresses lead to their matching topics. The Technical Summary bookmark reaches its subsection, and an unknown fragment on the former system page still reaches System.
- One search for **Open OnDemand** followed by selection of the matching result reaches the named guide heading.
- Both narrow-screen examples fit at 320 pixels. A dark-mode reader can reload, search, and switch back to light.

### Assumptions

Bookmark examples are relative to the published guide root. Local search covers guide content. External portals, policy documents, changes to cluster operations, search ranking guarantees, and new navigation features are outside this baseline.

### Evidence at the pinned revision

| Requirements | Implementation | Verification evidence and limits |
| --- | --- | --- |
| FR-001–004 | [Topic inventory](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/src/guide-sections.mjs), [guide assembly](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/scripts/assemble-guide.mjs), [contents navigation](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/src/components/GuideContents.jsx) | [Keyboard navigation](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L36), [narrow layout](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L76), and [13-section count and job example](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L86). Full topic order and the shareable Hotel target are also evidenced by the inventory and assembly. |
| FR-005 | [Bookmark mapping](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/scripts/assemble-guide.mjs), [redirect behavior](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/scripts/write-guide-redirects.mjs) | [All former topic addresses](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L29) and [Technical Summary bookmark](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L126). Unknown-fragment and scripting-disabled fallbacks were confirmed by source inspection only. |
| FR-006 | [Search control](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/src/theme/SearchBar/index.jsx), [local search configuration](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/docusaurus.config.mjs) | [Search, select a result, and reach its heading](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L60). |
| FR-007 | [Theme configuration](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/docusaurus.config.mjs) | [Keyboard toggle, reload, and search-page persistence](https://github.com/ofgarzon2662/tscc-docs/blob/1ab4bae559328a75ff5cc5d9fe6ab0fce9351d06/e2e/guide.spec.mjs#L109). |

The [archived CI run for this revision](https://github.com/ofgarzon2662/tscc-docs/actions/runs/47412572220/job/145319715897) records 42 passing browser tests on December 4, 2026. That suite includes accessibility scans on sampled pages and states. Full WCAG conformance and usability across assistive technologies remain unverified by this evidence.
