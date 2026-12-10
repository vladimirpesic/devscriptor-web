// Voluntary support through GitHub Sponsors, once or monthly, in any amount; it
// grants nothing. Both links open the same Sponsors page, on its one-time or its
// monthly option.
//
// External URLs, so callers open them in a new tab with rel="noopener". The
// deploy check (scripts/check-downloads.mts) probes them too, so a dead link
// fails it; it reads them from this file, which imports nothing, since Node
// runs that script without the site's module resolution. lib/navigation.ts
// re-exports them.

import type { NavItem } from './navigation'

/**
 * The GitHub Sponsors page. GitHub serves it once the Sponsors profile is
 * published; before that, and after it is unpublished, the address redirects
 * to the account's profile.
 */
export const SPONSORS_URL = 'https://github.com/sponsors/vladimirpesic'

export const supportNav: NavItem[] = [
  { label: 'One-time tip', href: `${SPONSORS_URL}?frequency=one-time` },
  { label: 'Monthly support', href: `${SPONSORS_URL}?frequency=recurring` },
]
