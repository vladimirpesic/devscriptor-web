import { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'
import { CodeBlock } from '@/components/code-block'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  BENCHMARK_ARCHIVE,
  LANGUAGE_RESULTS,
  LEADERBOARD,
  LEFTOVER_READS,
  MODEL_RESULTS,
  MULTILINGUAL,
  OVERLAP,
  TASK_PROMPT,
  type BenchmarkModelId,
  type ModelResult,
} from '@/lib/benchmarks'
import {
  AlertTriangle,
  BarChart3,
  Bot,
  Download,
  FileArchive,
  FlaskConical,
  GitBranch,
  Languages,
  ListChecks,
  Lock,
  Scale,
  Target,
  Trophy,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'SWE-bench Multilingual Results - Devscriptor',
  description:
    'Rusta with Devscriptor resolved 81.3% of SWE-bench Multilingual with DeepSeek V4.1-Flash, 78.7% with GLM-5.3 and 75.3% with Kimi K2.8 Preview, each at reasoning effort max: 300 real GitHub issues in nine languages, one attempt each, scored by the official harness. Every prediction, report and trajectory is published.',
}

// The vendors' colours, as on the Rusta page.
const TONES: Record<BenchmarkModelId, { text: string; border: string; bg: string; bar: string }> = {
  deepseek: { text: 'text-blue-300', border: 'border-blue-500/20', bg: 'bg-blue-500/5', bar: 'bg-blue-400' },
  glm: { text: 'text-red-300', border: 'border-red-500/20', bg: 'bg-red-500/5', bar: 'bg-red-400' },
  kimi: { text: 'text-emerald-300', border: 'border-emerald-500/20', bg: 'bg-emerald-500/5', bar: 'bg-emerald-400' },
}

const pct = (part: number, whole: number, digits = 1) => `${((100 * part) / whole).toFixed(digits)}%`
const share = (fraction: number) => `${(100 * fraction).toFixed(1)}%`
const millions = (n: number) => {
  const digits = n >= 1e8 ? 0 : 1
  return `${(n / 1e6).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })} M`
}
const points = (tasks: number) => ((100 * tasks) / MULTILINGUAL.tasks).toFixed(1)

const byId = Object.fromEntries(MODEL_RESULTS.map((m) => [m.id, m])) as Record<BenchmarkModelId, ModelResult>

const RESCORE = `base=${BENCHMARK_ARCHIVE.url.slice(0, BENCHMARK_ARCHIVE.url.lastIndexOf('/'))}
curl -LO $base/${BENCHMARK_ARCHIVE.name}
curl -LO $base/${BENCHMARK_ARCHIVE.name}.sha256
sha256sum -c ${BENCHMARK_ARCHIVE.name}.sha256
tar -xzf ${BENCHMARK_ARCHIVE.name}
cd ${BENCHMARK_ARCHIVE.name.replace(/\.tar\.gz$/, '')}

# Docker must be running: each task is scored in its own image.
pip install swebench==${MULTILINGUAL.harness}
python -m swebench.harness.run_evaluation \\
  -d ${MULTILINGUAL.dataset} \\
  -p deepseek/all_preds.jsonl \\
  --max_workers 4 -id rusta-deepseek`

function SectionHeading({
  icon: Icon,
  badge,
  tone,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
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

function Bar({ value, className }: { value: number; className: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
      <div className={`h-full rounded-full ${className}`} style={{ width: `${value}%` }} />
    </div>
  )
}

function ModelCard({ model }: { model: ModelResult }) {
  const tone = TONES[model.id]
  const facts: { label: string; value: ReactNode }[] = [
    { label: '95% interval', value: `${share(model.interval[0])} – ${share(model.interval[1])}` },
    {
      label: 'Time on a task',
      value: `${model.minutes.median.toFixed(1)} min median, ${model.minutes.mean.toFixed(1)} mean`,
    },
    { label: 'Model requests', value: `${model.steps.median} median` },
    {
      label: 'Tokens in',
      value: `${millions(model.tokens.input)}, ${pct(model.tokens.cached, model.tokens.input)} from cache`,
    },
    { label: 'Tokens out', value: millions(model.tokens.output) },
    { label: 'Cost', value: model.cost },
  ]
  return (
    <Card className={`border ${tone.border} ${tone.bg}`}>
      <CardHeader className="pb-4">
        <div className="text-sm text-slate-400">{model.vendor}</div>
        <CardTitle className={`text-xl ${tone.text}`}>{model.name}</CardTitle>
        <code className="text-xs text-slate-400">{model.modelId}</code>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <div className="text-5xl font-bold text-white">{pct(model.resolved, model.tasks)}</div>
          <div className="mt-1 text-sm text-slate-400">
            {model.resolved} of {model.tasks} tasks resolved
          </div>
          <div className="mt-3">
            <Bar value={(100 * model.resolved) / model.tasks} className={tone.bar} />
          </div>
        </div>
        <dl className="space-y-2 text-sm">
          {facts.map((f) => (
            <div key={f.label} className="flex justify-between gap-4 border-t border-slate-800/60 pt-2">
              <dt className="text-slate-400">{f.label}</dt>
              <dd className="text-right text-slate-300">{f.value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  )
}

function SetupCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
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

const ORDER: BenchmarkModelId[] = ['deepseek', 'glm', 'kimi']

export default function BenchmarksPage() {
  const best = (row: (typeof LANGUAGE_RESULTS)[number]) =>
    Math.max(...ORDER.map((id) => row.resolved[id]))

  return (
    <main className="min-h-screen bg-slate-950">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 border-cyan-500/30 bg-cyan-500/20 text-cyan-300">
              <Trophy className="mr-1 h-3 w-3" />
              Benchmark
            </Badge>
            <h1 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
              <span className="text-gradient">SWE-bench Multilingual</span>
              <br />
              <span className="text-white">Rusta + Devscriptor</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-slate-400">
              {MULTILINGUAL.tasks} real GitHub issues from {MULTILINGUAL.repositories} repositories in{' '}
              {MULTILINGUAL.languages} languages. Rusta, with Devscriptor’s code intelligence, resolved{' '}
              {pct(byId.kimi.resolved, MULTILINGUAL.tasks)} to {pct(byId.deepseek.resolved, MULTILINGUAL.tasks)}{' '}
              of them with models from DeepSeek, Z.AI and Moonshot AI — one attempt per task, scored by
              the official SWE-bench harness.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
              {[
                ['Tasks', `${MULTILINGUAL.tasks}, all of them`],
                ['Attempts', 'One per task (pass@1)'],
                ['Reasoning effort', MULTILINGUAL.effort],
                ['Scoring', `swebench ${MULTILINGUAL.harness}`],
                ['Stack', `Rusta ${MULTILINGUAL.rusta} · Devscriptor ${MULTILINGUAL.devscriptor}`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-slate-800 bg-slate-900/50 px-4 py-2">
                  <span className="text-slate-400">{label}:</span>
                  <span className="ml-2 font-semibold text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="border-t border-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              icon={BarChart3}
              badge="Results"
              tone="border-cyan-500/30 bg-cyan-500/20 text-cyan-300"
              title="Three models, one stack"
            >
              Every model ran every task once, at reasoning effort {MULTILINGUAL.effort}, with the
              same prompt, the same tools and the same limits. A task counts as resolved when the
              harness finds that the tests written for its fix now pass, and that the tests that
              passed before still do.
            </SectionHeading>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {MODEL_RESULTS.map((m) => (
                <ModelCard key={m.id} model={m} />
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-slate-400">
              {byId.deepseek.name} resolved the most, for ${byId.deepseek.usd} for all{' '}
              {MULTILINGUAL.tasks} tasks: under 5 cents a task, with{' '}
              {pct(byId.deepseek.tokens.cached, byId.deepseek.tokens.input)} of its input read from the
              prompt cache. The interval is where the true rate lies with 95% confidence, given 300
              tasks. A run that changed no file counts as unresolved: one for GLM and one for Kimi,
              on the same task. Tokens are summed over all 300 tasks.
            </p>
          </div>
        </div>
      </section>

      {/* By language */}
      <section className="border-t border-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              icon={Languages}
              badge="By language"
              tone="border-emerald-500/30 bg-emerald-500/20 text-emerald-300"
              title="Where each model does well"
            >
              Every model resolved more than half of the tasks in every language, and Go is the
              hardest for all three. DeepSeek has the best result in six of the eight rows, two of
              them shared with GLM; GLM leads in PHP and shares C++ with Kimi. The best result in
              each row is highlighted.
            </SectionHeading>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50">
              <div role="region" aria-label="Resolved tasks by language and model" tabIndex={0} className="overflow-x-auto">
                <table className="w-full whitespace-nowrap text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-left">
                      <th className="p-3 font-semibold text-slate-400">Language</th>
                      <th className="p-3 text-right font-semibold text-slate-400">Tasks</th>
                      {ORDER.map((id) => (
                        <th key={id} className={`p-3 text-right font-semibold ${TONES[id].text}`}>
                          {byId[id].name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {LANGUAGE_RESULTS.map((row, i) => (
                      <tr key={row.language} className={i % 2 === 0 ? 'bg-slate-950/40' : undefined}>
                        <td className="p-3 text-slate-300">{row.language}</td>
                        <td className="p-3 text-right text-slate-400">{row.tasks}</td>
                        {ORDER.map((id) => {
                          const resolved = row.resolved[id]
                          const top = resolved === best(row)
                          return (
                            <td
                              key={id}
                              className={`p-3 text-right ${top ? 'font-semibold text-white' : 'text-slate-400'}`}
                            >
                              {pct(resolved, row.tasks, 0)}
                              <span className="ml-2 text-xs text-slate-400">
                                {resolved}/{row.tasks}
                              </span>
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="border-t border-slate-800 px-4 py-3 text-xs leading-relaxed text-slate-400">
                JavaScript and TypeScript share a row: several of their repositories hold both. With
                12 to 44 tasks a language, a difference of a few tasks is within chance.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { value: OVERLAP.all, label: 'tasks resolved by all three' },
                {
                  value: OVERLAP.any,
                  label: `by at least one (${pct(OVERLAP.any, MULTILINGUAL.tasks)})`,
                },
                { value: OVERLAP.none, label: 'by none of them' },
                {
                  value: OVERLAP.only.deepseek + OVERLAP.only.glm + OVERLAP.only.kimi,
                  label: `by one alone: DeepSeek ${OVERLAP.only.deepseek}, GLM ${OVERLAP.only.glm}, Kimi ${OVERLAP.only.kimi}`,
                },
              ].map((tile) => (
                <div key={tile.label} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 text-center">
                  <div className="text-3xl font-bold text-white">{tile.value}</div>
                  <div className="mt-1 text-sm text-slate-400">{tile.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Against the leaderboard */}
      <section className="border-t border-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              icon={Scale}
              badge="Context"
              tone="border-amber-500/30 bg-amber-500/20 text-amber-300"
              title="Next to the official leaderboard"
            >
              SWE-bench’s own leaderboard runs every model in the same minimal agent,{' '}
              {LEADERBOARD.agent}, so it compares models. This page measures one agent with one
              set of tools. The scale is the same; the setups are not.
            </SectionHeading>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
              <div className="space-y-6">
                <Card className="border-slate-800 bg-slate-900/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base text-white">Rusta + Devscriptor</CardTitle>
                    <p className="text-sm text-slate-400">
                      {MULTILINGUAL.runDates} · one attempt per task
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {MODEL_RESULTS.map((m) => (
                      <div key={m.id}>
                        <div className="mb-1 flex justify-between gap-4 text-sm">
                          <span className={TONES[m.id].text}>{m.name}</span>
                          <span className="font-semibold text-white">{pct(m.resolved, m.tasks)}</span>
                        </div>
                        <Bar value={(100 * m.resolved) / m.tasks} className={TONES[m.id].bar} />
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-amber-300">
                    <AlertTriangle className="h-4 w-4" />
                    Why the two lists do not rank against each other
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-400">
                    <li>
                      <span className="text-slate-300">Newer models.</span> None of the three models here
                      is on the leaderboard. The entries nearest to them are their predecessors: DeepSeek
                      V3.2, GLM 5 and Kimi K2.5.
                    </li>
                    <li>
                      <span className="text-slate-300">A different agent.</span> A full coding agent is
                      expected to do better than a minimal one with only a shell. How much of the gap is
                      the agent and how much the newer models, these runs cannot tell apart.
                    </li>
                    <li>
                      <span className="text-slate-300">A generous budget.</span> Reasoning effort{' '}
                      {MULTILINGUAL.effort}, up to {MULTILINGUAL.maxSteps} model requests and{' '}
                      {MULTILINGUAL.hoursPerTask} hours of work per task, in an environment prepared so
                      that the project builds and its tests run offline.
                    </li>
                    <li>
                      <span className="text-slate-300">Not an official entry.</span> SWE-bench accepts
                      Multilingual submissions only from academic teams and research institutions with a
                      publication. These results are published here instead, with every file needed to
                      check them.
                    </li>
                  </ul>
                </div>
              </div>

              <Card className="border-slate-800 bg-slate-900/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-white">Official leaderboard</CardTitle>
                  <p className="text-sm text-slate-400">
                    {LEADERBOARD.agent} · {LEADERBOARD.dated} · one attempt per task
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {LEADERBOARD.entries.map((e) => (
                    <div key={e.name}>
                      <div className="mb-1 flex justify-between gap-4 text-sm">
                        <span className="text-slate-300">
                          {e.name}
                          <span className="ml-2 text-xs text-slate-400">{e.org}</span>
                        </span>
                        <span className="text-slate-300">{e.resolved.toFixed(1)}%</span>
                      </div>
                      <Bar value={e.resolved} className="bg-slate-500" />
                    </div>
                  ))}
                  <p className="pt-2 text-xs text-slate-400">
                    From{' '}
                    <a href={LEADERBOARD.url} className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300" target="_blank" rel="noopener noreferrer">
                      swebench.com
                    </a>
                    , Multilingual tab.
                  </p>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* Setup */}
      <section className="border-t border-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              icon={FlaskConical}
              badge="Method"
              tone="border-blue-500/30 bg-blue-500/20 text-blue-300"
              title="How the runs were made"
            >
              Rusta ran inside each task’s own container, as a developer would work on the
              project, cut off from anything that could hold the answer.
            </SectionHeading>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <SetupCard icon={Bot} title="The agent">
                <p>
                  Rusta {MULTILINGUAL.rusta}, headless, with every tool allowed except the web
                  tools, which were denied. Each run could make up to {MULTILINGUAL.maxSteps} model
                  requests and work for {MULTILINGUAL.hoursPerTask} hours; no run reached either
                  limit.
                </p>
                <p>
                  Devscriptor {MULTILINGUAL.devscriptor} was connected over MCP, with the task’s
                  repository indexed before the run began. The prompt asked the model to use it.
                </p>
              </SetupCard>
              <SetupCard icon={Lock} title="The environment">
                <p>
                  Each run started from the task’s own SWE-bench image, at the commit the issue was
                  reported against, with 2 CPUs and 8 GB of memory. Its only way out was an
                  allowlisting proxy that reached the model provider’s API and nothing else.
                </p>
                <p>
                  Before a run, the task’s build and test steps ran once on the unfixed code, so the
                  project built and its tests ran without the network. The tests written for the
                  fix were never in the environment.
                </p>
              </SetupCard>
              <SetupCard icon={GitBranch} title="No way to the fix">
                <p>
                  The repository’s git history was cut at the task’s base commit: every later
                  commit, branch and remote was removed and checked gone, so the upstream fix could
                  not be read from history. The model had no web access, and its prompt gave the
                  issue and general instructions: no hints, no test names.
                </p>
                <p>
                  The issues and their fixes are public, so a model may know a fix from its
                  training. At least one trajectory shows a model trying to recall the upstream fix;
                  with the history cut and the web closed, it could not look it up.
                </p>
              </SetupCard>
              <SetupCard icon={ListChecks} title="The patch and its score">
                <p>
                  The patch is every change the agent made to the repository. Scoring used the
                  official harness, swebench {MULTILINGUAL.harness}, in the task’s original image,
                  and every patch was scored.
                </p>
                <p>
                  Files that the build step created and the agent then changed, such as a test
                  runner’s cache, were left out of the patch, since the scoring image lacks them.
                  This touched 3 PHP tasks for each model.
                </p>
              </SetupCard>
              <SetupCard icon={Target} title="One attempt per task">
                <p>
                  Each model ran each task once, and every result counts. A restart of the runner
                  interrupted 4 runs before they had made a patch. They started again from scratch;
                  none had been scored, so no result was picked from two.
                </p>
                <p>
                  An earlier smoke test ran 8 of the tasks with an earlier prompt. Those tasks were
                  run again with the final prompt, and only the new results count.
                </p>
              </SetupCard>
              <SetupCard icon={AlertTriangle} title="The warm-up’s leftovers">
                <p>
                  The build-and-test step left its reports, caches and logs in the environment, such
                  as Maven’s surefire reports, PHPUnit’s result cache and, in the Go tasks, the
                  tests’ output in Go’s build cache. They name the existing tests that the scoring
                  runs, which hints at where the fix belongs.
                </p>
                <p>
                  Some runs named them in a tool call: DeepSeek {LEFTOVER_READS.deepseek.runs} (
                  {LEFTOVER_READS.deepseek.resolved} resolved), GLM {LEFTOVER_READS.glm.runs} (
                  {LEFTOVER_READS.glm.resolved}) and Kimi {LEFTOVER_READS.kimi.runs} (
                  {LEFTOVER_READS.kimi.resolved}), over {LEFTOVER_READS.tasks} tasks. Even if every
                  one of those resolutions came from the hint, the rates would fall by at most{' '}
                  {points(LEFTOVER_READS.deepseek.resolved)}, {points(LEFTOVER_READS.glm.resolved)}{' '}
                  and {points(LEFTOVER_READS.kimi.resolved)} percentage points.
                </p>
              </SetupCard>
            </div>

            <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/50">
              <div className="border-b border-slate-800 px-4 py-3">
                <h3 className="text-sm font-semibold text-white">The prompt every run got</h3>
                <p className="mt-1 text-xs text-slate-400">
                  The task’s issue goes in place of @PROBLEM_STATEMENT@.
                </p>
              </div>
              <pre tabIndex={0} className="m-0 overflow-x-auto rounded-none rounded-b-xl bg-slate-950 p-4 text-xs leading-relaxed text-slate-300">
                <code>{TASK_PROMPT}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Data */}
      <section id="data" className="scroll-mt-20 border-t border-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              icon={FileArchive}
              badge="Data"
              tone="border-cyan-500/30 bg-cyan-500/20 text-cyan-300"
              title="Every file, to check for yourself"
            >
              The predictions, the harness’s reports and the full trajectories of all{' '}
              {MULTILINGUAL.tasks * MODEL_RESULTS.length} runs, in one archive.
            </SectionHeading>

            <Card className="border-slate-800 bg-slate-900/50">
              <CardContent className="space-y-6 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="break-all font-mono text-sm text-white">{BENCHMARK_ARCHIVE.name}</div>
                    <div className="mt-1 text-sm text-slate-400">
                      {BENCHMARK_ARCHIVE.sizeMb} MB ·{' '}
                      <a href={BENCHMARK_ARCHIVE.sha256Url} className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300">
                        SHA-256
                      </a>
                    </div>
                  </div>
                  <a
                    href={BENCHMARK_ARCHIVE.url}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                </div>
                <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-400">
                  <li>
                    For each model: the predictions as the harness reads them, each task’s outcome,
                    and the harness’s files for each task it scored, including the full test output.
                  </li>
                  <li>
                    Each run’s trajectory: every message in order, with the model’s reasoning, its
                    tool calls and their results; and each run’s record of steps, tools, tokens and
                    time.
                  </li>
                  <li>The prompt and the Rusta configuration every run used.</li>
                  <li>
                    In a few runs the agent printed its environment, which held the provider’s API
                    key. Each such key is replaced with [REDACTED]; nothing else is redacted.
                  </li>
                </ul>
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-white">Score the predictions again</h3>
                  <CodeBlock code={RESCORE} language="bash" />
                </div>
              </CardContent>
            </Card>

            <p className="mt-6 text-center text-sm text-slate-400">
              Tasks from{' '}
              <a href={MULTILINGUAL.aboutUrl} className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300" target="_blank" rel="noopener noreferrer">
                SWE-bench Multilingual
              </a>{' '}
              (
              <a href={MULTILINGUAL.datasetUrl} className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300" target="_blank" rel="noopener noreferrer">
                {MULTILINGUAL.dataset}
              </a>
              ). Run {MULTILINGUAL.runDates}.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </main>
  )
}
