# Content and navigation model

This is a build-time model for static documentation. The [content map](content-map.md) supplies editorial decisions. Keep the source manifest as provenance.

| Record | Identity and relationships | Checks |
| --- | --- | --- |
| Document | Stable key, canonical path, page title, ordered root topics. Core, Condo, Hotel and NIST each own an outline. | Exactly four documents, one H1 per document, canonical URLs unique. Search is a utility route. |
| Heading | Stable ID, document key, parent ID or document root, order, visible title, source location. Reuse existing published IDs where feasible. | One parent, no cycles, one level below parent, order and accessible link labels match the article. Duplicate natural titles get distinct IDs. Changes to labels preserve old links. |
| Source block | Reviewed source path, line range or ordinal within pinned revision, kind, owning heading, destination and content fingerprint. Cover intro and unheaded passages as well as tables, figures, examples, warnings and procedures. | Account for every reader-facing block exactly once. Compare prose with agreed whitespace normalization, preserve meaningful code and command characters, line breaks, table cell associations and image descriptions. Keep captions and warning blocks with their subjects. |
| Legacy address | Public prefix, old path, old fragment, canonical document and optional heading. Multiple aliases can point to one destination. | Unique mappings for each source path and fragment pair. Compare flat-guide root hashes as well as earlier topic aliases. All targets must exist. Use old references as inputs to link migration. New production requests use only canonical addresses. See the [contract](contracts/urls.md). |
| Outline state | Current document and heading, expanded branches, and mobile disclosure state. Theme preference remains shared on the origin. | Following a heading reveals ancestors. Manually expanding a branch only changes the tree. Tab focus and passive scroll are independent. |

Generate table of contents, local links and migration metadata from the same reviewed ownership model. Validate the build against a **frozen legacy inventory** from the earlier release as well as the newly generated outline. This prevents accidental removal from both producer and verifier from appearing to pass.
