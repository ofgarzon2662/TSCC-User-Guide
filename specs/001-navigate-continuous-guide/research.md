# Hosting decision and cutover

Use one production repository and one GitHub Pages project, both named `TSCC-User-Guide`. Rename the existing repository in place during cutover so its history, reviews and source stay together. The `tscc-docs` Pages address is a preproduction address. Its lifetime ends at cutover, with no ongoing redirect site, maintenance window for aliases, or cross-repository publishing job.

GitHub derives a project site’s path from its repository name. Its repository rename redirects specifically exclude project-site URLs. A bookmark to the old Pages path can therefore stop working even when a GitHub source link redirects. Update maintained links directly. [GitHub Pages site types](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [GitHub repository renaming](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository)

## Before scheduling the rename

Build the four documents and search assets under the exact candidate base on CI. Verify all canonical targets in the migration inventory. Replace maintained URLs in navigation, examples of guide links, README, workflow settings and test configuration. Identify externally maintained links for their owners. Resolve the release audit, record the candidate SHA, and rehearse a fallback artifact that works at the new prefix. Check name availability and the permissions to rename and deploy immediately before cutover.

## Release and recovery

Rename once, update the Git remote and repository-specific references, confirm branch protections, environment permissions and Pages settings, then deploy the verified revision with the repository’s own pinned Actions workflow. A brief gap while Pages publishes at the new path is possible. Verify the exact URL casing, all four documents, search, assets and anchors on the public host. Check that the old project path no longer serves a separate guide or compatibility site. Record observed responses; host caching may delay retirement. Do not reuse the old repository name.

Before the first rename, retain two independently tested, deployable artifacts at the final prefix: the release candidate and a distinct four-document recovery build from an earlier verified source checkpoint with the core content, stable URLs, assets and local search intact. Record each full source SHA, workflow run, immutable artifact identity, digest and retrieval location in the release record. Verify retrieval and smoke-test the recovery artifact at the exact final prefix before scheduling cutover. If a distinct passing recovery checkpoint is unavailable, defer the rename.

For a transient publishing failure, retry deployment of the verified candidate. For a candidate application regression, restore the distinct recovery artifact, then verify all four titles, a core and companion deep link, local search, assets and absence of old-prefix dependencies. If both builds share the defect, deploy a corrected revision after these checks pass. Record which failure was rehearsed, the artifact used and the observed result. After later releases the last verified production artifact can serve as the recovery point.

## Candidate link inventory

The README, built navigation, sitemap, search index and asset references use the case-sensitive production prefix. The footer links to the active GitHub source repository. Historical references in the specification and its baseline fixture identify the old deployment. No externally owned incoming reference was identified in the repository inventory. External training materials and personal bookmarks cannot be enumerated from this checkout.
