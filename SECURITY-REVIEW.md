# Security review

Baseline checked December 14, 2026. The site produces static public pages. The TSCC portal login stays on SDSC's portal.

| Component | Reviewed version |
| --- | --- |
| Node.js LTS | 22.23.5 |
| Docusaurus and classic preset | 3.10.2 |
| Docusaurus local search | 0.55.3 |
| React and React DOM | 19.3.1 |
| Cheerio | 1.2.0 |
| Playwright and axe integration | 1.65.2 and 4.14.1 |

On December 14 the prior lockfile produced 19 high and 14 moderate findings in the full audit and 20 high and 14 moderate findings in the production audit. The affected paths included the CSS selector parser used by Cheerio, SVG processing and webpack error formatting, and the preview server’s SockJS WebSocket driver.

With the two overrides below refreshed, a clean installation using Node 22.23.5 and `npm ci --ignore-scripts` succeeded. Both `npm audit --audit-level=high` and `npm audit --omit=dev --audit-level=high` reported zero known vulnerabilities. The date and lockfile identify the scope of that result. The four importer regression tests passed. An isolated checkout of source revision `4810d3c` with the refreshed lockfile built successfully and passed all 42 desktop and mobile browser tests for the single-page baseline, including accessibility, images and search.

| Override | Purpose |
| --- | --- |
| `serialize-javascript@7.1.3` | Patched webpack build dependency |
| `tinypool@2.1.2` | Patched Docusaurus worker dependency |
| `websocket-driver@0.8.3` under SockJS | Patched preview-server dependency |
| `css-what@8.1.0` | Patched selector parsing and serialization, including nested dependencies of css-select and SVGO |
| `uuid@11.1.1` under SockJS | Patched preview-server dependency |

The css-what override crosses the older major requested by some consumers. Run importer, production build, SVG rendering and browser regressions when changing this pin. [Selector parser advisory](https://github.com/advisories/GHSA-2xp8-p559-r942) · [WebSocket driver advisory](https://github.com/advisories/GHSA-mxfr-rg9v-vp3c)

Review these overrides on Docusaurus upgrades and remove each when the dependency graph selects a patched version on its own.

## Controls

- The importer uses a fixed set of public SDSC HTML URLs, disallows redirects, limits response sizes, and uses a list of approved image paths and PNG signature validation. It keeps a small set of HTML elements and attributes and preserves only allowed link schemes. Scraping and deployment are separate operations.
- Workflows use commit-pinned actions, read-only permissions for build and test jobs, and checkout without persistent credentials. The deployment job receives Pages and OIDC permissions after verification on `main`. The workflow installs from the lockfile with dependency lifecycle scripts disabled.
- Dependabot monitors npm and GitHub Actions. CI fails on high or critical dependencies flagged by npm audit. The scheduled audit additionally surfaces moderate findings. Review lockfile changes, newly declared actions, and any imported content before release.

See [GitHub Actions secure use guidance](https://docs.github.com/en/actions/reference/security/secure-use) and the [Node.js releases policy](https://nodejs.org/en/about/previous-releases).
