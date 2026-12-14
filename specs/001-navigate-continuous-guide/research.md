# Hosting decision and cutover

Use one production repository and one GitHub Pages project, both named `TSCC-User-Guide`. Rename the existing repository in place during cutover so its history, reviews and source stay together. The `tscc-docs` Pages address is a preproduction address. Its lifetime ends at cutover, with no ongoing redirect site, maintenance window for aliases, or cross-repository publishing job.

GitHub derives a project site’s path from its repository name. Its repository rename redirects specifically exclude project-site URLs. A bookmark to the old Pages path can therefore stop working even when a GitHub source link redirects. Update maintained links directly. [GitHub Pages site types](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [GitHub repository renaming](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository)

## Before scheduling the rename

Build the four documents and search assets under the exact candidate base on CI. Verify all canonical targets in the migration inventory. Replace maintained URLs in navigation, examples of guide links, README, workflow settings and test configuration. Identify externally maintained links for their owners. Resolve the release audit, record the candidate SHA, and rehearse a fallback artifact that works at the new prefix. Check name availability and the permissions to rename and deploy immediately before cutover.

## Release and recovery

Rename once, update the Git remote and repository-specific references, confirm branch protections, environment permissions and Pages settings, then deploy the verified revision with the repository’s own pinned Actions workflow. A brief gap while Pages publishes at the new path is possible. Verify the exact URL casing, all four documents, search, assets and anchors on the public host. Check that the old project path no longer serves a separate guide or compatibility site. Record observed responses; host caching may delay retirement. Do not reuse the old repository name.

If preparation fails, defer the rename. After the rename, recover at the new address by redeploying the last verified artifact built for that prefix or a corrected candidate. Maintain one production deployment throughout recovery.
