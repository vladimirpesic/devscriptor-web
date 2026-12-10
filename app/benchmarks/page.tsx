import { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'
import { Badge } from '@/components/ui/badge'
import { ColorTabs, type ColorTab } from '@/components/color-tabs'
import { pct } from '@/components/benchmarks/common'
import { DeepSweResults } from '@/components/benchmarks/deepswe'
import { SweBenchResults } from '@/components/benchmarks/swe-bench'
import { DEEPSWE, MODEL_RESULTS, MULTILINGUAL } from '@/lib/benchmarks'
import { Trophy } from 'lucide-react'

const DEEPSWE_SCORE = pct(DEEPSWE.solved, DEEPSWE.tasks)
const SWE_RANGE = (() => {
  const rates = MODEL_RESULTS.map((m) => m.resolved / m.tasks)
  return `${(100 * Math.min(...rates)).toFixed(1)}–${pct(Math.max(...rates), 1)}`
})()

export const metadata: Metadata = {
  title: 'Benchmarks - Devscriptor',
  description: `Rusta with Devscriptor solved ${DEEPSWE_SCORE} of DeepSWE ${DEEPSWE.version}, ${DEEPSWE.tasks} long-horizon feature tasks, with ${DEEPSWE.model.name}, and resolved ${SWE_RANGE} of SWE-bench Multilingual with models from DeepSeek, Z.AI and Moonshot AI: one attempt per task, graded by each benchmark’s own harness. Every run is published.`,
}

const TABS: ColorTab[] = [
  {
    id: 'deepswe',
    label: 'DeepSWE',
    note: `${DEEPSWE.tasks} long-horizon tasks`,
    active: 'data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300',
    dot: 'bg-cyan-400',
  },
  {
    id: 'swe-bench',
    label: 'SWE-bench',
    note: `Multilingual · ${MULTILINGUAL.tasks} issues`,
    active: 'data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-300',
    dot: 'bg-violet-400',
  },
]

export default function BenchmarksPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 border-cyan-500/30 bg-cyan-500/20 text-cyan-300">
              <Trophy className="mr-1 h-3 w-3" />
              Benchmarks
            </Badge>
            <h1 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
              <span className="text-gradient">Rusta + Devscriptor</span>
              <br />
              <span className="text-white">on real coding work</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-slate-400">
              Rusta, with Devscriptor’s code intelligence, solved {DEEPSWE_SCORE} of DeepSWE’s
              long-horizon feature tasks with {DEEPSWE.model.name}, and resolved {SWE_RANGE} of
              SWE-bench Multilingual’s GitHub issues with models from DeepSeek, Z.AI and Moonshot AI.
              One attempt per task, graded by each benchmark’s own harness, and every run published.
            </p>
          </div>
        </div>
      </section>

      <ColorTabs
        tabs={TABS}
        label="Benchmark"
        frame="container mx-auto px-4"
        listClassName="mx-auto max-w-2xl sm:grid-cols-2"
        panels={{ deepswe: <DeepSweResults />, 'swe-bench': <SweBenchResults /> }}
      />

      <Footer />
      <BackToTop />
    </main>
  )
}
