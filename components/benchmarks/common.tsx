import type { ComponentType, ReactNode } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

/** `part` of `whole` as a percentage, e.g. 75.2%. */
export const pct = (part: number, whole: number, digits = 1) => `${((100 * part) / whole).toFixed(digits)}%`

/** A fraction as a percentage, e.g. 0.6652 as 66.5%. */
export const share = (fraction: number) => `${(100 * fraction).toFixed(1)}%`

export const LINK = 'text-cyan-400 underline underline-offset-4 hover:text-cyan-300'

export function SectionHeading({
  icon: Icon,
  badge,
  tone,
  title,
  children,
}: {
  icon: ComponentType<{ className?: string }>
  badge: string
  tone: string
  title: string
  children: ReactNode
}) {
  return (
    <div className="mb-12 text-center">
      <Badge className={`mb-4 ${tone}`}>
        <Icon className="mr-1 h-3 w-3" />
        {badge}
      </Badge>
      <h2 className="mb-4 text-3xl font-bold text-white">{title}</h2>
      <p className="mx-auto max-w-3xl text-lg text-slate-400">{children}</p>
    </div>
  )
}

export function Bar({ value, className }: { value: number; className: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
      <div className={`h-full rounded-full ${className}`} style={{ width: `${value}%` }} />
    </div>
  )
}

export function SetupCard({
  icon: Icon,
  title,
  children,
}: {
  icon: ComponentType<{ className?: string }>
  title: string
  children: ReactNode
}) {
  return (
    <Card className="border-slate-800 bg-slate-900/50">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-cyan-500/10">
            <Icon className="h-5 w-5 text-cyan-400" />
          </div>
          <CardTitle className="text-base text-white">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-sm leading-relaxed text-slate-400">{children}</CardContent>
    </Card>
  )
}

/** A benchmark's title block at the top of its tab: name, summary and setup chips. */
export function BenchmarkIntro({
  title,
  children,
  chips,
}: {
  title: string
  children: ReactNode
  chips: [string, string][]
}) {
  return (
    <section className="pb-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
          <div className="mx-auto max-w-3xl space-y-4 text-lg text-slate-400">{children}</div>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
            {chips.map(([label, value]) => (
              <div key={label} className="rounded-lg border border-slate-800 bg-slate-900/50 px-4 py-2">
                <span className="text-slate-400">{label}:</span>
                <span className="ml-2 font-semibold text-white">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
