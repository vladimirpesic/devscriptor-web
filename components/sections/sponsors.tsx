import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CORPORATE_EMAIL_HREF, MONTHLY_URL } from '@/lib/sponsorship'
import { Building2, Github, HandHeart, Heart, ShieldCheck, Wrench } from 'lucide-react'

const pillars = [
  {
    icon: Wrench,
    title: 'Keep both tools maintained',
    description:
      'One maintainer, two products, five platform targets per release. Sponsorship buys the time for fixes, dependency updates, documentation and releases.',
  },
  {
    icon: ShieldCheck,
    title: 'Signed builds, published benchmarks',
    description:
      'Funds macOS signing and notarization (the builds are unsigned today), a Windows code-signing certificate, CI, and the model credits behind the DeepSWE and SWE-bench runs.',
  },
  {
    icon: Building2,
    title: 'A path for companies',
    description:
      'From $100 a month: the company name or logo in the READMEs and on the sponsor page, priority triage and a best-effort support channel. GitHub bills the organization.',
  },
]

export function Sponsors() {
  return (
    <section id="sponsor" className="relative overflow-hidden border-t border-slate-900 py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-900/10 via-transparent to-transparent" />
      <div className="container relative mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Badge className="mb-4 border-rose-500/30 bg-rose-500/20 text-rose-300">
            <Heart className="mr-1 h-3 w-3" />
            Sponsorship
          </Badge>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Free software, funded by the people who use it
          </h2>
          <p className="text-lg text-slate-400">
            Devscriptor, Rusta and this website are GPL-3.0-only, free for everyone, at work and
            anywhere. Sponsorship pays for the work that keeps them that way.
          </p>
        </div>

        <div className="mb-10 grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, description }) => (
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

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="/sponsor/"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-pink-600 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <HandHeart aria-hidden="true" className="h-4 w-4" />
            Sponsorship tiers
          </a>
          <a
            href={MONTHLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
          >
            <Github aria-hidden="true" className="h-4 w-4" />
            Sponsor on GitHub
          </a>
          <a
            href={CORPORATE_EMAIL_HREF}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
          >
            <Building2 aria-hidden="true" className="h-4 w-4" />
            Corporate sponsorship
          </a>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Sponsoring never changes the license: no key, no seats, no locked features. Tiers and
          what they fund are on the sponsor page.
        </p>
      </div>
    </section>
  )
}
