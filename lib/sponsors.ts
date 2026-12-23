// The sponsor wall, as shown on /sponsor/.
//
// Names and logos are used with the sponsor's written permission (ask at
// contact@devscriptor.com), and a listing is not an endorsement. Logos are
// files in public/sponsors/, served from this site: the Content Security
// Policy allows images from its own origin only, never a remote URL. The same
// list is kept in SPONSORS.md in the devscriptor and rusta repositories.

export type SponsorTierName =
  | 'Supporter'
  | 'Backer'
  | 'Team'
  | 'Business'
  | 'Partner'
  | 'One-time'

export interface Sponsor {
  /** The name to show. */
  name: string
  /** Where the name leads: an https:// address, or a path on this site. Omitted, it is plain text. */
  href?: string
  /** A logo in public/sponsors/, as it is served, e.g. '/sponsors/acme.svg'. Omitted, the name stands alone. */
  logo?: string
  tier: SponsorTierName
  /** The month the sponsorship started, e.g. 'December 2026'. */
  since?: string
}

/** Nobody yet: the page shows the invitation instead of the wall. */
export const SPONSORS: Sponsor[] = []
