<!-- Sync impact: 2.0.0 to 3.0.0. Maintainer-approved one-time exception for retirement of the preproduction Pages prefix. Production bookmark continuity remains mandatory. -->

# TSCC User Guide Constitution

**Version** 3.0.0 · **Ratified** 2026-12-14 · **Last amended** 2026-12-14

## Purpose and scope

Help researchers find and use documented TSCC services. The guide describes cluster operations. Changes to cluster configuration, access policy, and pricing belong to the responsible service owners.

The guide publishes public documentation. Direct readers to the official SDSC portal for sign-in. Credential entry and authentication take place on that portal.

## Principles

1. **Trace operational guidance to SDSC.** Preserve the meaning of commands, tables, diagrams, and access instructions. Record source URLs in the migration manifest. Verify changes to operational guidance against an authoritative source or a TSCC maintainer.
   Review imported changes against the published guide before release. If authoritative sources disagree about pricing, access, or instructions for the NIST environment, the responsible service owner resolves the discrepancy before the revised guidance is published.
2. **Keep each document readable and addressable.** Publish the core TSCC User Guide and three standalone companion pages for TSCC Condo, TSCC Hotel, and the TSCC NIST 800-171 Compliant Environment. Readers can read each document continuously, search locally across all four, and share direct links to sections within each. When content moves between pages or the public base path changes, preserve production bookmarks by taking readers to the corresponding material at its new address. At initial production launch, retire the preproduction `/tscc-docs/` prefix and migrate maintained references to `/TSCC-User-Guide/`. Bookmarks under that preproduction prefix may stop resolving. This exception applies only to that cutover.
3. **Design for accessible use.** Target WCAG 2.2 Level AA. Support keyboard navigation, mobile layouts, and legible light and dark themes. Verify affected reader journeys in both themes with Playwright and axe, and exercise changed interactions directly, including keyboard use. Follow the applicable SDSC and UC San Diego guidelines for official marks, typography, and color. [SDSC Brand Guide](https://www.sdsc.edu/about/brand.html) · [UC San Diego Web and Digital](https://brand.ucsd.edu/using-the-brand/web-and-digital/index.html)
4. **Verify before publishing.** Follow the [repository security review](../../SECURITY-REVIEW.md) and required GitHub Actions checks. Keep reviewed dependency versions, audit thresholds, and workflow controls in the security review. Distinguish a successful build from a verified Pages deployment.
5. **Specify behavior before changing it.** Capture existing behavior against a named revision. For a change, update the owning feature spec with observable acceptance criteria, clarify consequential decisions, and trace them through the plan, tasks, and verification. Size the artifacts to the change.

## Governance

The project maintainer ratifies the constitution and approves subsequent amendments. Propose amendments in a pull request with the rationale and affected specs or tests. Record the version and ratification date on adoption, and update the version and amendment date when an amendment is approved.

In each feature plan’s Constitution Check, record how the design satisfies each applicable principle. If the plan conflicts with a principle, revise the plan or obtain maintainer approval for an amendment before implementing the affected work.
