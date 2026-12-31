// The sponsorship offer, said once.
//
// The /sponsor/ page reads the tiers, the funding breakdown, the sponsor FAQ and
// the corporate contact link from here; the FAQ shares SPONSOR_FAQ, and the
// footer links to the page through sponsorNav. Every other surface carries a
// short link to /sponsor/ instead of repeating the offer.
// The tiers mirror the ones published on GitHub Sponsors (up to 10 monthly and
// 10 one-time, prices in USD; a published tier's price cannot be edited, so a
// price change means retiring the tier and creating another).
//
// GitHub charges individuals nothing and organizations up to 6% (3% on
// invoiced billing, whose invoices start at $5,000). The corporate section of
// /sponsor/ states both and sends smaller amounts to email.

import { MODEL_RESULTS } from './benchmarks'
import { CONTACT_EMAIL, type NavItem } from './navigation'
import { SPONSORS_URL } from './support'

/** GitHub Sponsors, on its monthly option. */
export const MONTHLY_URL = `${SPONSORS_URL}?frequency=recurring`

/** GitHub Sponsors, on its one-time option. */
export const ONE_TIME_URL = `${SPONSORS_URL}?frequency=one-time`

/** Opens the visitor's mail client with a corporate-sponsorship subject. */
export const CORPORATE_EMAIL_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Corporate sponsorship')}`

export interface SponsorTier {
  id: string
  name: string
  /** Price in USD, as published on GitHub. */
  price: number
  period: 'month' | 'once'
  /** Who the tier is for, in a phrase. */
  audience: string
  benefits: string[]
  /** The Sponsors page, on the matching billing period. */
  href: string
  /** The tier to point teams at. */
  popular?: boolean
}

export const MONTHLY_TIERS: SponsorTier[] = [
  {
    id: 'supporter',
    name: 'Supporter',
    price: 5,
    period: 'month',
    audience: 'For developers who want both tools kept healthy',
    benefits: [
      'Your name on the sponsors list in SPONSORS.md',
      'Funds maintenance: releases, triage and dependency updates',
    ],
    href: MONTHLY_URL,
  },
  {
    id: 'backer',
    name: 'Backer',
    price: 25,
    period: 'month',
    audience: 'For regular users of the tools',
    benefits: [
      'Everything in Supporter',
      'Your issues and feature requests triaged first (best effort)',
      'Your name on the sponsor wall on this site',
    ],
    href: MONTHLY_URL,
  },
  {
    id: 'team',
    name: 'Team',
    price: 100,
    period: 'month',
    audience: 'For teams that run the tools at work',
    benefits: [
      'Everything in Backer',
      'Company name and link in the project READMEs and on this page',
      'Priority triage of the issues you open',
    ],
    href: MONTHLY_URL,
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: 500,
    period: 'month',
    audience: 'For companies that depend on the tools',
    benefits: [
      'Everything in Team',
      "Your company's logo on this page",
      'A support email with a best-effort reply within two business days',
      'A quarterly look at priorities and the roadmap',
    ],
    href: MONTHLY_URL,
  },
  {
    id: 'partner',
    name: 'Partner',
    price: 1000,
    period: 'month',
    audience: 'For companies whose workflow rests on Devscriptor and Rusta',
    benefits: [
      'Everything in Business',
      'Top placement on this page and in the READMEs',
      'Acknowledged in the release notes',
      'A monthly 30-minute call on priorities and issues',
    ],
    href: MONTHLY_URL,
  },
]

export const ONE_TIME_TIERS: SponsorTier[] = [
  {
    id: 'one-time-gift',
    name: 'One-time gift',
    price: 25,
    period: 'once',
    audience: 'For developers who want to say thanks once',
    benefits: [
      'Your name on the sponsors list in SPONSORS.md',
      'One payment, no subscription',
    ],
    href: ONE_TIME_URL,
  },
  {
    id: 'one-time-team',
    name: 'One-time team',
    price: 150,
    period: 'once',
    audience: 'For a team or small company',
    benefits: [
      'Company name and link in the project READMEs',
      'Listed on this page for 12 months',
    ],
    href: ONE_TIME_URL,
  },
  {
    id: 'one-time-business',
    name: 'One-time business',
    price: 500,
    period: 'once',
    audience: 'For a company, in a single payment',
    benefits: [
      'Logo and link on this page for 12 months',
      'Company name in the project READMEs for 12 months',
    ],
    href: ONE_TIME_URL,
  },
]

export interface FundingLine {
  /** Target share of sponsorship income, in percent. */
  share: number
  title: string
  detail: string
}

/** The runs billed per token, and the ones that ran on subscriptions. */
const PAID_RUNS = MODEL_RESULTS.filter((m) => m.usd !== null)
const SUBSCRIPTION_RUNS = MODEL_RESULTS.filter((m) => m.usd === null)

export const FUNDING_ALLOCATION: FundingLine[] = [
  {
    share: 60,
    title: 'Maintainer time',
    detail:
      'Triage, fixes, dependency updates, releases, documentation and support for Devscriptor and Rusta — the bulk of what sponsorship pays for.',
  },
  {
    share: 15,
    title: 'Code signing and notarization',
    detail:
      'The Apple Developer Program ($99 a year) to sign and notarize the macOS builds — unsigned today, which is why the download page tells macOS users to run xattr -d com.apple.quarantine — and a Windows code-signing certificate, so installs stop tripping SmartScreen.',
  },
  {
    share: 15,
    title: 'CI and release engineering',
    detail:
      'Five runner targets per product per release — Linux x86_64 and aarch64, macOS Apple Silicon and Intel, Windows x86_64 — plus the language-server and embedding-model mirrors.',
  },
  {
    share: 10,
    title: 'Benchmarks, security and docs',
    detail: `Model API credits for the published benchmark runs (${PAID_RUNS.map((m) => `${m.name} cost ${m.cost} for its ${m.tasks}-task run`).join('; ')}; ${SUBSCRIPTION_RUNS.map((m) => m.name).join(' and ')} ran on vendor subscriptions), dependency and security review, documentation.`,
  },
]

export interface SponsorQuestion {
  question: string
  answer: string
}

/** Shown on /sponsor/ and, with the category it is filed under, on /faq/. */
export const SPONSOR_FAQ: SponsorQuestion[] = [
  {
    question: 'Is sponsorship required to use Devscriptor or Rusta?',
    answer:
      'No. Both are free software under the GNU GPL v3.0 (GPL-3.0-only), free for personal and commercial use alike, with no license key, no seats and no expiry. Sponsorship is optional: it funds their maintenance.',
  },
  {
    question: 'Can my company sponsor and get an invoice?',
    answer:
      'Yes. Sponsor from your GitHub organization account: GitHub bills the organization, and the receipt or invoice comes from GitHub. GitHub charges organizations up to 6% of the sponsorship (3% on invoiced billing), and its invoiced billing has a $5,000 minimum per invoice. For amounts under that, or for a yearly arrangement, email contact@devscriptor.com.',
  },
  {
    question: 'Is sponsorship a charitable donation?',
    answer:
      'No. It is a business sponsorship of open-source maintenance, receipted by GitHub. The project is not a charity, and sponsorship is not presented as a tax-deductible donation; account for it as a business expense in your own books.',
  },
  {
    question: 'Does sponsoring buy a license, a support contract or a feature?',
    answer:
      'No license changes hands: the GPL v3.0 already grants everyone the same rights, and the source stays public. Team and higher tiers add recognition and a best-effort support channel; feature requests from sponsors are considered first, and nothing is promised.',
  },
  {
    question: 'How are sponsors listed?',
    answer:
      'By name and link, and with a logo only with written permission. GitHub lets a sponsorship be public or private, and nobody is listed by default: tell us at contact@devscriptor.com if you want to appear on the sponsor wall, in the READMEs or in SPONSORS.md. A listing is not an endorsement.',
  },
  {
    question: 'Can we sponsor anonymously?',
    answer:
      'Yes. GitHub Sponsors can keep a sponsorship private, and the site lists only sponsors who ask to be listed.',
  },
  {
    question: 'What is the money spent on?',
    answer:
      'Maintainer time for both tools, code signing and notarization, CI and release engineering across five platform targets, benchmark runs on DeepSWE and SWE-bench Multilingual, dependency and security review, and documentation. The target share of each is on the sponsor page.',
  },
]

/** The site-wide sponsor link: the /sponsor/ page holds the tiers, what they fund and the corporate path. */
export const sponsorNav: NavItem[] = [
  { label: 'Sponsor the tools', href: '/sponsor/' },
]
