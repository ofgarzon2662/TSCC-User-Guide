# Public URL and navigation contract

The common origin is `https://ofgarzon2662.github.io`. Below, OLD means `/tscc-docs/` and NEW means `/TSCC-User-Guide/`. Concatenate exactly, preserving case. Use trailing slashes on page URLs. Each canonical document publishes its own canonical URL. Only NEW is published in production. Search is a utility of the same site.

| Preproduction reference to replace | Canonical replacement |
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

**Migration acceptance.** The table is a translation inventory for updating maintained links. For each known old path and fragment, derive its replacement and verify the replacement directly at NEW. The old addresses are outside the production service contract after retirement. Visitors using an old Pages bookmark may receive a 404. Do not emit old-prefix redirect stubs. Preserve stable section IDs where possible and test the final search query and heading destinations. Verify generated assets, navigation, search entries and canonical metadata use NEW.

**New navigation.** A heading link within its own document stays in the same tab, exposes the fragment, and supports Back. A documentation link to a different document, including a search result, shows a compact new-window icon and includes “opens in new tab” in its accessible name before activation and uses opener isolation. Opening a canonical address directly uses the current tab. Confirm one new tab on ordinary keyboard or pointer activation, the correct heading/title in it, original scroll position after close, and native modified-click behavior.
