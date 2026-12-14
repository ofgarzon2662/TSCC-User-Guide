# Public URL and navigation contract

The common origin is `https://ofgarzon2662.github.io`. Below, OLD means `/tscc-docs/` and NEW means `/TSCC-User-Guide/`. Concatenate exactly, preserving case. Use trailing slashes on page URLs. Each canonical document publishes its own canonical URL. Compatibility documents are static entry points with a readable link and a noindex directive.

| Address entered or bookmarked | Required destination |
| --- | --- |
| OLD or OLD#guide-title | NEW, guide introduction |
| OLDhotel/, OLD#hotel | NEWhotel/, Hotel page title |
| OLDcondo/, OLD#condo | NEWcondo/, Condo page title |
| OLDnist-800-171/, OLD#nist-800-171 | NEWnist-800-171/, NIST page title |
| OLDsystem/#technical-summary or OLD#guide-system-technical-summary | NEW#guide-system-technical-summary, Technical Summary |
| OLDhotel/#join-the-hotel-program or OLD#guide-hotel-join-the-hotel-program | NEWhotel/#guide-hotel-join-the-hotel-program |
| OLDcondo/#service-fees or OLD#guide-condo-service-fees | NEWcondo/#guide-condo-service-fees |
| OLDnist-800-171/#how-to-request-access or OLD#guide-nist-800-171-how-to-request-access | NEWnist-800-171/#guide-nist-800-171-how-to-request-access |
| OLDstorage/#missing-heading | NEW#storage, the storage topic |
| OLDhotel/#missing-heading | NEWhotel/, Hotel page title |
| OLD#unknown | NEW, guide introduction |
| OLDsearch/?q=Open+OnDemand | NEWsearch/?q=Open+OnDemand, same query |

**All aliases.** Freeze the baseline inventory before changing assembly: all 13 routes from `src/guide-sections.mjs`, their fragment maps produced by `scripts/assemble-guide.mjs`, and actual public root IDs from the verified baseline artifact. Join them to the new page and stable ID for the same material. Retain existing root IDs as targets or aliases if rewritten headings acquire different slugs. Test every mapped pair, including opaque imported anchors. Fail the build on ambiguous aliases, missing targets, redirect loops or duplicate IDs within a document. Preserve path context for repeated names such as `narrow-wysiwyg-1`. Unknown or malformed fragments fall back to the owning topic or page. Root URLs with an unrecognized fragment fall back to the guide introduction.

**Static hosting.** URL fragments are available in the browser. Generate a stub for the old root, each real old path, and search. Read the decoded fragment against a fixed lookup and replace the current location in one hop. Derive outputs only from reviewed same-origin destinations. Preserve a search query as encoded data. Legacy navigation uses the current tab. Without scripting, provide a direct link or refresh to the known path’s topic/page. At the old root the fallback is the canonical introduction with links to the companions: a static response cannot select a different document from the incoming hash alone. Report this limitation separately when testing.

**New navigation.** A heading link within its own document stays in the same tab, exposes the fragment, and supports Back. A documentation link to a different document, including a search result, visibly and accessibly announces “opens in a new tab” before activation and uses opener isolation. Direct address entry and automatic legacy redirects do not spawn tabs. Confirm one new tab on ordinary keyboard or pointer activation, the correct heading/title in it, original scroll position after close, and native modified-click behavior.
