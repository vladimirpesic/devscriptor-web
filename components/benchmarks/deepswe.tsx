import { CodeBlock } from '@/components/code-block'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Bar, BenchmarkIntro, LINK, SectionHeading, SetupCard, pct, share } from '@/components/benchmarks/common'
import {
  DEEPSWE,
  DEEPSWE_ARCHIVE,
  DEEPSWE_LANGUAGES,
  DEEPSWE_LEADERBOARD,
  DEEPSWE_TRACKER,
} from '@/lib/benchmarks'
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Download,
  FileArchive,
  FlaskConical,
  ListChecks,
  ListOrdered,
  Lock,
  Puzzle,
  Scale,
  ShieldCheck,
  Target,
} from 'lucide-react'

/** Kimi's colour, as on the Rusta page. */
const TONE = { text: 'text-emerald-300', border: 'border-emerald-500/20', bg: 'bg-emerald-500/5', bar: 'bg-emerald-400' }

const SCORE = pct(DEEPSWE.solved, DEEPSWE.tasks)

/** The sentence that states the result: the independent tracker quotes it. */
export const DEEPSWE_RESULT = `Rusta with Devscriptor and ${DEEPSWE.model.name} at reasoning effort ${DEEPSWE.effort} solved ${DEEPSWE.solved} of the ${DEEPSWE.tasks} tasks (${SCORE}), one attempt per task.`

const GRADE_AGAIN = `base=${DEEPSWE_ARCHIVE.url.slice(0, DEEPSWE_ARCHIVE.url.lastIndexOf('/'))}
curl -LO $base/${DEEPSWE_ARCHIVE.name}
curl -LO $base/${DEEPSWE_ARCHIVE.name}.sha256
sha256sum -c ${DEEPSWE_ARCHIVE.name}.sha256
tar -xzf ${DEEPSWE_ARCHIVE.name}
git clone ${DEEPSWE.repoUrl}.git
git -C deep-swe checkout ${DEEPSWE.commit}

# Docker must be running: each patch is graded in its task's verifier image.
# Name tasks to grade only those, e.g. abs-stepped-slices.
${DEEPSWE_ARCHIVE.name.replace(/\.tar\.gz$/, '')}/setup/grade.sh deep-swe`

const list = (items: string[]) => `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

/** The DeepSWE tab of the benchmarks page. */
export function DeepSweResults() {
  const facts: { label: string; value: string }[] = [
    { label: '95% interval', value: `${share(DEEPSWE.interval[0])} – ${share(DEEPSWE.interval[1])}` },
    {
      label: 'Time on a task',
      value: `${DEEPSWE.minutes.median.toFixed(1)} min median, ${DEEPSWE.minutes.mean.toFixed(1)} mean`,
    },
    { label: 'Longest run', value: `${DEEPSWE.minutes.longest} min` },
    { label: 'Run', value: DEEPSWE.runDates },
  ]

  return (
    <>
      <BenchmarkIntro
        title={`${DEEPSWE.name} ${DEEPSWE.version}`}
        chips={[
          ['Tasks', `${DEEPSWE.tasks}, all of them`],
          ['Attempts', 'One per task (pass@1)'],
          ['Model', DEEPSWE.model.name],
          ['Reasoning effort', DEEPSWE.effort],
          ['Grading', `DeepSWE’s verifiers, via Pier ${DEEPSWE.pier}`],
          ['Stack', `Rusta ${DEEPSWE.rusta} · Devscriptor ${DEEPSWE.devscriptor}`],
        ]}
      >
        <p>
          {DEEPSWE.by}’s {DEEPSWE.tasks} long-horizon tasks in {DEEPSWE.repositories} open-source
          repositories, written in {list(DEEPSWE.languages)}. Almost every task asks for a new
          feature, and its reference solution adds {DEEPSWE.solution.lines} lines across{' '}
          {DEEPSWE.solution.files} files on average.
        </p>
        <p className="font-medium text-slate-200">{DEEPSWE_RESULT}</p>
      </BenchmarkIntro>

      {/* Result */}
      <section className="border-t border-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              icon={BarChart3}
              badge="Result"
              tone="border-cyan-500/30 bg-cyan-500/20 text-cyan-300"
              title="Every task, once"
            >
              {DEEPSWE.model.name} worked through each task in Rusta at reasoning effort{' '}
              {DEEPSWE.effort}, on its own from the task’s description to a committed change. A task
              counts as solved when every one of its hidden tests passes: the tests of the new
              feature, and the project’s tests that passed before.
            </SectionHeading>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
              <Card className={`border ${TONE.border} ${TONE.bg}`}>
                <CardHeader className="pb-4">
                  <div className="text-sm text-slate-400">{DEEPSWE.model.vendor}</div>
                  <CardTitle className={`text-xl ${TONE.text}`}>{DEEPSWE.model.name}</CardTitle>
                  <code className="text-xs text-slate-400">{DEEPSWE.model.modelId}</code>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div>
                    <div className="text-5xl font-bold text-white">{SCORE}</div>
                    <div className="mt-1 text-sm text-slate-400">
                      {DEEPSWE.solved} of {DEEPSWE.tasks} tasks solved
                    </div>
                    <div className="mt-3">
                      <Bar value={(100 * DEEPSWE.solved) / DEEPSWE.tasks} className={TONE.bar} />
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

              <Card className="border-slate-800 bg-slate-900/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-white">By language</CardTitle>
                  <p className="text-sm text-slate-400">Tasks solved, by the language DeepSWE gives each</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {DEEPSWE_LANGUAGES.map((row) => (
                    <div key={row.language}>
                      <div className="mb-1 flex justify-between gap-4 text-sm">
                        <span className="text-slate-300">{row.language}</span>
                        <span>
                          <span className="font-semibold text-white">{pct(row.solved, row.tasks, 0)}</span>
                          <span className="ml-2 text-xs text-slate-400">
                            {row.solved}/{row.tasks}
                          </span>
                        </span>
                      </div>
                      <Bar value={(100 * row.solved) / row.tasks} className={TONE.bar} />
                    </div>
                  ))}
                  <p className="border-t border-slate-800 pt-3 text-xs leading-relaxed text-slate-400">
                    With five tasks each, JavaScript and Rust say little on their own.
                  </p>
                </CardContent>
              </Card>
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-slate-400">
              The interval is where the true rate lies with 95% confidence, given {DEEPSWE.tasks}{' '}
              tasks.
            </p>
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
              DeepSWE’s own leaderboard runs every model in the same minimal agent,{' '}
              {DEEPSWE_LEADERBOARD.agent}, and averages repeated passes over the tasks; this run is one
              pass with a full coding agent, so the two lists are a reference for each other, not a
              head-to-head ranking.
            </SectionHeading>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
              <div className="space-y-6">
                <Card className="border-slate-800 bg-slate-900/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base text-white">Rusta + Devscriptor</CardTitle>
                    <p className="text-sm text-slate-400">{DEEPSWE.runDates} · one attempt per task</p>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-1 flex justify-between gap-4 text-sm">
                      <span className={TONE.text}>
                        {DEEPSWE.model.name}
                        <span className="ml-2 text-xs text-slate-400">{DEEPSWE.effort}</span>
                      </span>
                      <span className="font-semibold text-white">{SCORE}</span>
                    </div>
                    <Bar value={(100 * DEEPSWE.solved) / DEEPSWE.tasks} className={TONE.bar} />
                    <p className="mt-2 text-xs text-slate-400">
                      95% interval {share(DEEPSWE.interval[0])} – {share(DEEPSWE.interval[1])}
                    </p>
                  </CardContent>
                </Card>

                <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-cyan-300">
                    <ListOrdered className="h-4 w-4" />
                    Every published DeepSWE score
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-slate-400">
                    The independent DeepSWE tracker gathers the official board, the labs’ own
                    reports and outside runs with other agents in one place, each score linked to
                    the page that published it.
                  </p>
                  <a
                    href={DEEPSWE_TRACKER.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 font-medium text-cyan-300 transition-colors hover:bg-cyan-500/20"
                  >
                    {DEEPSWE_TRACKER.host}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <Card className="border-slate-800 bg-slate-900/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-white">Official leaderboard</CardTitle>
                  <p className="text-sm text-slate-400">
                    {DEEPSWE_LEADERBOARD.agent} · updated {DEEPSWE_LEADERBOARD.dated} · its{' '}
                    {DEEPSWE_LEADERBOARD.entries.length} models at{' '}
                    {Math.min(...DEEPSWE_LEADERBOARD.entries.map((e) => e.resolved))}% or more, of{' '}
                    {DEEPSWE_LEADERBOARD.models}
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {DEEPSWE_LEADERBOARD.entries.map((e) => (
                    <div key={e.name}>
                      <div className="mb-1 flex justify-between gap-4 text-sm">
                        <span className="text-slate-300">
                          {e.name}
                          <span className="ml-2 text-xs text-slate-400">
                            {e.effort} · {e.org}
                          </span>
                        </span>
                        <span className="whitespace-nowrap text-slate-300">
                          {e.resolved}%<span className="ml-1 text-xs text-slate-400">±{e.margin}</span>
                        </span>
                      </div>
                      <Bar value={e.resolved} className="bg-slate-500" />
                    </div>
                  ))}
                  <p className="pt-2 text-xs text-slate-400">
                    From{' '}
                    <a href={DEEPSWE_LEADERBOARD.url} className={LINK} target="_blank" rel="noopener noreferrer">
                      deepswe.datacurve.ai
                    </a>
                    , each model at its best reasoning effort.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Method */}
      <section className="border-t border-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              icon={FlaskConical}
              badge="Method"
              tone="border-blue-500/30 bg-blue-500/20 text-blue-300"
              title="How the run was made"
            >
              Rusta ran inside each task’s own container, through Pier, the runner behind DeepSWE’s
              leaderboard, cut off from anything that could hold the answer.
            </SectionHeading>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <SetupCard icon={Puzzle} title="The tasks">
                <p>
                  Each task describes a change to a real open-source project in plain language,
                  almost always a new feature, and hidden tests check the result. The reference
                  solutions add {DEEPSWE.solution.lines} lines across {DEEPSWE.solution.files} files on
                  average.
                </p>
                <p>
                  Rusta worked on a task for {DEEPSWE.minutes.median.toFixed(0)} minutes at the median
                  and {DEEPSWE.minutes.longest} at the longest, with no one stepping in.
                </p>
              </SetupCard>
              <SetupCard icon={Bot} title="The agent">
                <p>
                  Rusta {DEEPSWE.rusta}, headless, with every tool allowed except the web tools, which
                  were denied. Each run could take up to {DEEPSWE.maxTurns.toLocaleString('en-US')}{' '}
                  model turns and {DEEPSWE.timeLimitMinutes} minutes, inside DeepSWE’s own limit of
                  three hours.
                </p>
                <p>
                  Devscriptor {DEEPSWE.devscriptor} was connected over MCP, with the task’s repository
                  indexed before the run. The prompt was the task’s own instruction, unchanged;
                  Rusta’s system prompt introduces Devscriptor’s tools, as in any session with it
                  connected.
                </p>
              </SetupCard>
              <SetupCard icon={Lock} title="The environment">
                <p>
                  Each run started from the task’s prebuilt image, with the repository at its base
                  commit, 2 CPUs and 8 GB of memory. The task has no network: Pier’s proxy let the
                  agent reach the model provider’s API and nothing else.
                </p>
                <p>
                  DeepSWE’s tasks and reference solutions are public, so a model may know some of them
                  from training; with the network closed, it could not look them up.
                </p>
              </SetupCard>
              <SetupCard icon={ListChecks} title="The patch and its grade">
                <p>
                  The patch is everything the agent committed, as a diff from the base commit.
                  DeepSWE’s verifier graded it in a fresh container with the task’s hidden tests, as
                  it grades the leaderboard’s runs.
                </p>
                <p>
                  A task counts as solved only when every one of those tests passes, and every
                  task’s result counts.
                </p>
              </SetupCard>
              <SetupCard icon={Target} title="One attempt per task">
                <p>
                  Each task counts once, from a run that went to its end. Eighteen runs that stopped
                  early started again from scratch: fifteen whose first request the model plan’s usage
                  limit refused, and three that a restart of the machine cut off before grading.
                </p>
                <p>
                  A 10-task trial came first. Its tasks ran again in the full run, and only the full
                  run counts.
                </p>
              </SetupCard>
              <SetupCard icon={ShieldCheck} title="Checked for test tampering">
                <p>
                  An outside audit of DeepSWE showed that a patch can pass by changing how the tests
                  run or report their results. Every solved patch here was checked for that — test
                  hooks, skipped tests, altered exit codes — and none has any.
                </p>
              </SetupCard>
            </div>
          </div>
        </div>
      </section>

      {/* Data */}
      <section id="deepswe-data" className="scroll-mt-20 border-t border-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              icon={FileArchive}
              badge="Data"
              tone="border-cyan-500/30 bg-cyan-500/20 text-cyan-300"
              title="Every run, to check for yourself"
            >
              The patches, the verifier’s reports and the full trajectories of all {DEEPSWE.tasks}{' '}
              runs, in one archive.
            </SectionHeading>

            <Card className="border-slate-800 bg-slate-900/50">
              <CardContent className="space-y-6 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="break-all font-mono text-sm text-white">{DEEPSWE_ARCHIVE.name}</div>
                    <div className="mt-1 text-sm text-slate-400">
                      {DEEPSWE_ARCHIVE.sizeMb} MB ·{' '}
                      <a href={DEEPSWE_ARCHIVE.sha256Url} className={LINK}>
                        SHA-256
                      </a>
                    </div>
                  </div>
                  <a
                    href={DEEPSWE_ARCHIVE.url}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                </div>
                <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-400">
                  <li>
                    For each task: the patch that was graded, the verifier’s reward and test reports,
                    and its full test output.
                  </li>
                  <li>
                    Each run’s trajectory: the whole session in order, with the model’s reasoning, its
                    tool calls and their results; Rusta’s event stream with its token usage; and
                    Pier’s own record of the run.
                  </li>
                  <li>
                    The Pier agent, the Rusta configuration, and a script that grades every patch
                    again in its task’s verifier image.
                  </li>
                  <li>
                    Paths on the machine that ran them are shortened. In three runs the agent printed
                    its environment, which held the password of that run’s own proxy; it is replaced
                    with [REDACTED]. Nothing else is changed, and no API key is in it.
                  </li>
                </ul>
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-white">Grade the patches again</h3>
                  <CodeBlock code={GRADE_AGAIN} language="bash" />
                </div>
              </CardContent>
            </Card>

            <p className="mt-6 text-center text-sm text-slate-400">
              Tasks from{' '}
              <a href={DEEPSWE.url} className={LINK} target="_blank" rel="noopener noreferrer">
                {DEEPSWE.name} {DEEPSWE.version}
              </a>{' '}
              by {DEEPSWE.by} (
              <a href={DEEPSWE.repoUrl} className={LINK} target="_blank" rel="noopener noreferrer">
                datacurve-ai/deep-swe
              </a>
              ). Run {DEEPSWE.runDates}.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
