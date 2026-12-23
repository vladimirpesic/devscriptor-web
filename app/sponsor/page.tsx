import { Metadata } from 'next'
import Image from 'next/image'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ColorTabs, type ColorTab } from '@/components/color-tabs'
import { CONTACT_EMAIL } from '@/lib/navigation'
import { LICENSE_NAME, LICENSE_SPDX } from '@/lib/licensing'
import { SPONSORS_URL, supportNav } from '@/lib/support'
import {
  CORPORATE_EMAIL_HREF,
  FUNDING_ALLOCATION,
  MONTHLY_TIERS,
  ONE_TIME_TIERS,
  SPONSOR_FAQ,
  type SponsorTier,
} from '@/lib/sponsorship'
import { SPONSORS } from '@/lib/sponsors'
import {
  Building2,
  Check,
  Github,
  HandHeart,
  Heart,
  Mail,
  Receipt,
  ShieldCheck,
  Wrench,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sponsor Devscriptor & Rusta',
  description: `Sponsor Devscriptor and Rusta: monthly tiers from $5 for individuals and from $100 for teams, one-time sponsorships, and a corporate path billed by GitHub. Sponsorship funds maintenance, signed builds, CI and the published benchmarks; both tools stay free software under ${LICENSE_SPDX}.`,
}

const TIER_TABS: ColorTab[] = [
  {
    id: 'monthly',
    label: 'Monthly',
    note: '$5 to $1,000 a month',
    active: 'data-[state=active]:bg-rose-500/20 data-[state=active]:text-rose-300',
    dot: 'bg-rose-400',
  },
  {
    id: 'one-time',
    label: 'One-time',
    note: '$25 to $500 once',
    active: 'data-[state=active]:bg-sky-500/20 data-[state=active]:text-sky-300',
    dot: 'bg-sky-400',
  },
]

const REASONS = [
  {
    icon: Wrench,
    title: 'Maintenance is a job',
    description:
      'One maintainer builds and ships Devscriptor and Rusta: releases for five platform targets, fixes, dependency updates, documentation and the issues you open. Sponsorship buys that time.',
  },
  {
    icon: ShieldCheck,
    title: 'Signed builds and published benchmarks',
    description:
      'Sponsorship pays for macOS signing and notarization, a Windows code-signing certificate, CI runners, and the model credits behind the DeepSWE and SWE-bench Multilingual runs.',
  },
  {
    icon: Building2,
    title: 'A company path with a receipt',
    description:
      'From $100 a month, companies get their name and link in the READMEs and on this page, priority triage and a best-effort support email — billed by GitHub, with GitHub’s receipt or invoice.',
  },
]

function TierCard({ tier }: { tier: SponsorTier }) {
  return (
    <Card
      className={`flex h-full flex-col ${
        tier.popular ? 'border-rose-500/40 bg-rose-500/5' : 'border-slate-800 bg-slate-900/50'
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg text-white">{tier.name}</CardTitle>
          {tier.popular && (
            <Badge className="border-rose-500/30 bg-rose-500/20 text-rose-200">
              Most popular for teams
            </Badge>
          )}
        </div>
        <p className="text-3xl font-bold text-white">
          ${tier.price.toLocaleString('en-US')}
          <span className="text-sm font-normal text-slate-400">
            {tier.period === 'month' ? ' / month' : ' once'}
          </span>
        </p>
        <p className="text-sm text-slate-400">{tier.audience}</p>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <ul className="mb-6 space-y-2">
          {tier.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2 text-sm text-slate-300">
              <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
        <a
          href={tier.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Sponsor on GitHub at the ${tier.name} tier`}
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm font-medium text-rose-200 transition-colors hover:bg-rose-500/20"
        >
          <Github aria-hidden="true" className="h-4 w-4" />
          Sponsor on GitHub
        </a>
      </CardContent>
    </Card>
  )
}

function TierGrid({ tiers, columns }: { tiers: SponsorTier[]; columns: string }) {
  return (
    <div className={`grid gap-6 ${columns}`}>
      {tiers.map((tier) => (
        <TierCard key={tier.id} tier={tier} />
      ))}
    </div>
  )
}

export default function SponsorPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 border-rose-500/30 bg-rose-500/20 text-rose-300">
              <Heart className="mr-1 h-3 w-3" />
              Sponsorship
            </Badge>
            <h1 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
              <span className="text-gradient">Sponsor the tools</span>
              <br />
              <span className="text-white">you run every day</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-slate-400">
              Devscriptor and Rusta are free software, built and maintained by one person and
              funded by the people and companies who use them. Sponsorship is optional and changes
              no license: it pays for the work that keeps both tools — and this site — in good
              shape.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#tiers"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-pink-600 px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
              >
                <HandHeart aria-hidden="true" className="h-4 w-4" />
                See the tiers
              </a>
              <a
                href="#companies"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-6 py-3 font-medium text-white transition-colors hover:bg-slate-700"
              >
                <Building2 aria-hidden="true" className="h-4 w-4" />
                Sponsor as a company
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why sponsor */}
      <section className="pb-8">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {REASONS.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="h-full border-slate-800 bg-slate-900/50">
                <CardHeader className="pb-3">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/10">
                    <Icon aria-hidden="true" className="h-5 w-5 text-rose-400" />
                  </div>
                  <CardTitle className="text-base text-white">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-slate-400">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section id="tiers" className="scroll-mt-24 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 text-center">
              <h2 className="mb-3 text-3xl font-bold text-white">Tiers</h2>
              <p className="mx-auto max-w-2xl text-slate-400">
                Every tier is billed through GitHub Sponsors, in US dollars. Pick a monthly tier to
                keep the work going, or a one-time sponsorship to say thanks once.
              </p>
            </div>
            <ColorTabs
              tabs={TIER_TABS}
              label="Billing period"
              listClassName="grid-cols-2"
              panels={{
                monthly: <TierGrid tiers={MONTHLY_TIERS} columns="md:grid-cols-2 xl:grid-cols-3" />,
                'one-time': <TierGrid tiers={ONE_TIME_TIERS} columns="md:grid-cols-3" />,
              }}
            />
            <p className="mt-6 text-center text-sm text-slate-400">
              Any other amount works too on{' '}
              <a
                href={SPONSORS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
              >
                GitHub Sponsors
              </a>
              . Sponsorship never unlocks a license: the {LICENSE_NAME} already grants everyone
              the same rights.
            </p>
          </div>
        </div>
      </section>

      {/* Where the money goes */}
      <section id="funding" className="scroll-mt-24 border-t border-slate-900 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-3 text-3xl font-bold text-white">What sponsorship funds</h2>
            <p className="mb-8 max-w-2xl text-slate-400">
              Target shares of sponsorship income, reviewed as the goals on GitHub Sponsors are
              met. What is left pays the maintainer for the time.
            </p>
            <div className="overflow-hidden rounded-xl border border-slate-800">
              {FUNDING_ALLOCATION.map((line, i) => (
                <div
                  key={line.title}
                  className={`flex flex-col gap-2 p-5 sm:flex-row sm:gap-6 ${
                    i % 2 === 0 ? 'bg-slate-900/50' : 'bg-slate-950'
                  }`}
                >
                  <div className="w-16 flex-shrink-0 text-2xl font-bold text-rose-300">
                    {line.share}%
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{line.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{line.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Companies */}
      <section id="companies" className="scroll-mt-24 border-t border-slate-900 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <Badge className="mb-4 border-blue-500/30 bg-blue-500/20 text-blue-300">
              <Building2 className="mr-1 h-3 w-3" />
              For companies
            </Badge>
            <h2 className="mb-4 text-3xl font-bold text-white">Sponsor as an organization</h2>
            <p className="mb-8 max-w-3xl text-slate-400">
              There is no license to buy: the {LICENSE_NAME} already lets your whole company run
              Devscriptor and Rusta on any number of machines, and a sponsor gets no extra rights.
              A corporate sponsorship pays for maintenance and adds recognition and a channel to
              the maintainer.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="h-full border-slate-800 bg-slate-900/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg text-white">
                    <Github aria-hidden="true" className="h-5 w-5 text-slate-400" />
                    Billed by GitHub
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-relaxed text-slate-400">
                  <p>
                    Sponsor from your GitHub organization account. GitHub bills the organization,
                    and the receipt — or, with invoiced billing, the invoice — comes from GitHub
                    in the organization’s billing settings.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                      <span>Personal accounts: GitHub charges no fee on the sponsorship.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                      <span>
                        Organizations: GitHub charges up to 6% — card processing and its service
                        fee — or 3% on invoiced billing.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                      <span>
                        Invoiced billing starts at $5,000 per invoice, so it suits amounts at that
                        level or a yearly arrangement.
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="h-full border-slate-800 bg-slate-900/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg text-white">
                    <Mail aria-hidden="true" className="h-5 w-5 text-slate-400" />
                    Email for the rest
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="mb-4 text-sm leading-relaxed text-slate-400">
                    For an amount under GitHub’s invoice minimum, a yearly arrangement, or a
                    purchase order, write to {CONTACT_EMAIL} with the tier you have in mind and
                    the billing entity. The price of a tier is the price on this page; GitHub’s
                    fee, where it applies, is GitHub’s.
                  </p>
                  <a
                    href={CORPORATE_EMAIL_HREF}
                    className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-2.5 text-sm font-medium text-blue-200 transition-colors hover:bg-blue-500/20"
                  >
                    <Receipt aria-hidden="true" className="h-4 w-4" />
                    Email about corporate sponsorship
                  </a>
                </CardContent>
              </Card>
            </div>
            <p className="mt-6 max-w-3xl text-sm text-slate-400">
              To be listed on this page or in the READMEs: the name as it should appear, a link,
              and — from Business up — a logo file (SVG or PNG) with written permission to use it.
              Listings are not endorsements, and logos are served from this site; nothing is
              loaded from a third party.
            </p>
          </div>
        </div>
      </section>

      {/* Sponsor wall */}
      <section id="sponsors" className="scroll-mt-24 border-t border-slate-900 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-3 flex items-center gap-2 text-3xl font-bold text-white">
              <Heart aria-hidden="true" className="h-6 w-6 text-rose-400" />
              Sponsors
            </h2>
            {SPONSORS.length > 0 ? (
              <>
                <p className="mb-8 max-w-2xl text-slate-400">
                  People and companies funding the maintenance of Devscriptor and Rusta. A listing
                  is not an endorsement.
                </p>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {SPONSORS.map((sponsor) => (
                    <li
                      key={sponsor.name}
                      className="flex flex-col items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5"
                    >
                      {sponsor.logo && (
                        <Image
                          src={sponsor.logo}
                          alt={`${sponsor.name} logo`}
                          width={160}
                          height={48}
                          className="h-12 w-auto object-contain"
                        />
                      )}
                      {sponsor.href ? (
                        <a
                          href={sponsor.href}
                          {...(sponsor.href.startsWith('http')
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="font-medium text-white underline underline-offset-4 hover:text-rose-200"
                        >
                          {sponsor.name}
                        </a>
                      ) : (
                        <span className="font-medium text-white">{sponsor.name}</span>
                      )}
                      <p className="text-xs text-slate-400">
                        {sponsor.tier}
                        {sponsor.since ? ` · since ${sponsor.since}` : ''}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <Card className="border-slate-800 bg-slate-900/50">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/10">
                    <HandHeart aria-hidden="true" className="h-6 w-6 text-rose-400" />
                  </div>
                  <p className="mx-auto max-w-xl text-slate-400">
                    No sponsors yet. The first names will appear here, and in SPONSORS.md in both
                    repositories. If your company would like to be first, email{' '}
                    <a
                      href={CORPORATE_EMAIL_HREF}
                      className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section id="faq" className="scroll-mt-24 border-t border-slate-900 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-3 text-3xl font-bold text-white">Sponsorship questions</h2>
            <p className="mb-8 max-w-2xl text-slate-400">
              The short answers. The{' '}
              <a href="/faq/" className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300">
                FAQ
              </a>{' '}
              covers the tools themselves, and the{' '}
              <a href="/terms/" className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300">
                license page
              </a>{' '}
              what the GPL already grants.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {SPONSOR_FAQ.map((item) => (
                <Card key={item.question} className="h-full border-slate-800 bg-slate-900/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base leading-snug text-white">
                      {item.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-slate-400">{item.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-slate-900 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/10">
                <HandHeart aria-hidden="true" className="h-6 w-6 text-rose-400" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-white">Sponsor Devscriptor and Rusta</h2>
              <p className="mx-auto mb-6 max-w-xl text-slate-400">
                Every tier runs through GitHub Sponsors, with a GitHub account. Nothing about your
                code is involved, and the license stays {LICENSE_SPDX} for everyone.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {supportNav.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-5 py-2.5 text-sm font-medium text-rose-200 transition-colors hover:bg-rose-500/20"
                  >
                    <Heart aria-hidden="true" className="h-4 w-4" />
                    {link.label}
                  </a>
                ))}
                <a
                  href={CORPORATE_EMAIL_HREF}
                  className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-5 py-2.5 text-sm font-medium text-blue-200 transition-colors hover:bg-blue-500/20"
                >
                  <Building2 aria-hidden="true" className="h-4 w-4" />
                  Corporate sponsorship
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                Payments, receipts and organization billing are handled by GitHub. Tiers and what
                they fund are above; the{' '}
                <a href="/terms/" className="text-cyan-400 underline underline-offset-4">
                  license
                </a>{' '}
                is unaffected by any of it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </main>
  )
}

