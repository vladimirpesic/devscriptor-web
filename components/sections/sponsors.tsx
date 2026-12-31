import { Badge } from '@/components/ui/badge'
import { HandHeart, Heart } from 'lucide-react'

export function Sponsors() {
  return (
    <section id="sponsor" className="relative overflow-hidden border-t border-slate-900 py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-900/10 via-transparent to-transparent" />
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="mb-4 border-rose-500/30 bg-rose-500/20 text-rose-300">
            <Heart className="mr-1 h-3 w-3" />
            Sponsorship
          </Badge>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Free software, funded by the people who use it
          </h2>
          <p className="text-lg text-slate-400">
            Devscriptor, Rusta and this website are GPL-3.0-only, free for everyone, at work and
            anywhere. Sponsorship is optional and pays for the work that keeps them that way;
            sponsoring never changes the license: no key, no seats, no locked features. Tiers and
            what they fund are on the sponsor page.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="/sponsor/"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-pink-600 px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
            >
              <HandHeart aria-hidden="true" className="h-4 w-4" />
              Sponsorship tiers and what they fund
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
