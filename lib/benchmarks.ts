// Every figure the benchmarks page shows: Rusta with Devscriptor on DeepSWE and
// on SWE-bench Multilingual. They are computed from the runs' records and the
// graders' reports, which DEEPSWE_ARCHIVE and BENCHMARK_ARCHIVE hold in full.

export type BenchmarkModelId = 'deepseek' | 'glm' | 'kimi'

export interface ModelResult {
  id: BenchmarkModelId
  name: string
  vendor: string
  /** The model id Rusta sent. */
  modelId: string
  resolved: number
  tasks: number
  /** The 95 % Wilson interval of the share resolved. */
  interval: [number, number]
  /** Time the agent worked on a task. */
  minutes: { median: number; mean: number }
  /** Model requests in a task. */
  steps: { median: number }
  /** Tokens over all tasks; `cached` is the part of `input` read from the prompt cache. */
  tokens: { input: number; cached: number; output: number }
  /** What the runs cost in dollars, for pay-per-token billing. */
  usd: number | null
  /** How the runs were paid for. */
  cost: string
  /** Runs that ended without changing any file. */
  emptyPatches: number
}

export interface LanguageResult {
  language: string
  tasks: number
  resolved: Record<BenchmarkModelId, number>
}

export interface LeaderboardEntry {
  name: string
  org: string
  /** Percent of the tasks resolved. */
  resolved: number
}

export const MULTILINGUAL = {
  dataset: 'SWE-bench/SWE-bench_Multilingual',
  datasetUrl: 'https://huggingface.co/datasets/SWE-bench/SWE-bench_Multilingual',
  aboutUrl: 'https://www.swebench.com/multilingual.html',
  tasks: 300,
  repositories: 41,
  languages: 9,
  runDates: '9–11 November 2026',
  rusta: '1.0.0',
  devscriptor: '1.0.4',
  harness: '5.0.2',
  maxSteps: 250,
  hoursPerTask: 4,
  effort: 'max',
}

export const MODEL_RESULTS: ModelResult[] = [
  {
    id: 'deepseek',
    name: 'DeepSeek V4.1-Flash',
    vendor: 'DeepSeek',
    modelId: 'deepseek-flash',
    resolved: 244,
    tasks: 300,
    interval: [0.7654, 0.8534],
    minutes: { median: 4.7, mean: 5.7 },
    steps: { median: 44 },
    tokens: { input: 967063951, cached: 945544832, output: 8863983 },
    usd: 13.98,
    cost: '$13.98 at DeepSeek’s pay-per-token prices',
    emptyPatches: 0,
  },
  {
    id: 'glm',
    name: 'GLM-5.3',
    vendor: 'Z.AI',
    modelId: 'glm-5.3',
    resolved: 236,
    tasks: 300,
    interval: [0.7368, 0.8292],
    minutes: { median: 9.9, mean: 13.4 },
    steps: { median: 32 },
    tokens: { input: 559388018, cached: 540136128, output: 6977279 },
    usd: null,
    cost: 'GLM Coding Plan Max subscription',
    emptyPatches: 1,
  },
  {
    id: 'kimi',
    name: 'Kimi K2.8 Preview',
    vendor: 'Moonshot AI',
    modelId: 'kimi-for-coding',
    resolved: 226,
    tasks: 300,
    interval: [0.7016, 0.7987],
    minutes: { median: 10.0, mean: 13.0 },
    steps: { median: 32 },
    tokens: { input: 1294409074, cached: 1262766950, output: 15701402 },
    usd: null,
    cost: 'Kimi Code subscription',
    emptyPatches: 1,
  },
]

/** JavaScript and TypeScript share a row: several of their repositories hold both. */
export const LANGUAGE_RESULTS: LanguageResult[] = [
  { language: 'C', tasks: 30, resolved: { deepseek: 26, glm: 26, kimi: 25 } },
  { language: 'C++', tasks: 12, resolved: { deepseek: 8, glm: 9, kimi: 9 } },
  { language: 'Go', tasks: 42, resolved: { deepseek: 27, glm: 27, kimi: 25 } },
  { language: 'Java', tasks: 43, resolved: { deepseek: 40, glm: 38, kimi: 38 } },
  { language: 'JavaScript / TypeScript', tasks: 43, resolved: { deepseek: 37, glm: 32, kimi: 35 } },
  { language: 'PHP', tasks: 43, resolved: { deepseek: 35, glm: 36, kimi: 30 } },
  { language: 'Ruby', tasks: 44, resolved: { deepseek: 33, glm: 31, kimi: 30 } },
  { language: 'Rust', tasks: 43, resolved: { deepseek: 38, glm: 37, kimi: 34 } },
]

/** Tasks by how many of the three models resolved them. */
export const OVERLAP = {
  all: 212,
  any: 256,
  none: 44,
  only: { deepseek: 9, glm: 7, kimi: 2 },
}

/**
 * The full run's runs whose tool calls named what the warm-up's test run left in the image
 * (test reports and caches, test logs, the tests' output in Go's build cache), and how many
 * of them were resolved. They are of `tasks` tasks.
 */
export const LEFTOVER_READS: { tasks: number } & Record<BenchmarkModelId, { runs: number; resolved: number }> = {
  tasks: 47,
  deepseek: { runs: 35, resolved: 26 },
  glm: { runs: 13, resolved: 11 },
  kimi: { runs: 13, resolved: 9 },
}

/** The official leaderboard's Multilingual entries, all run with the same minimal agent. */
export const LEADERBOARD: { url: string; agent: string; dated: string; entries: LeaderboardEntry[] } = {
  url: 'https://www.swebench.com/',
  agent: 'mini-SWE-agent 2.0',
  dated: 'February 2026',
  entries: [
    { name: 'Gemini 3 Flash', org: 'Google DeepMind', resolved: 72.7 },
    { name: 'Claude 4.6 Opus', org: 'Anthropic', resolved: 72.0 },
    { name: 'Claude 4.5 Opus', org: 'Anthropic', resolved: 70.7 },
    { name: 'GLM 5', org: 'Z.ai', resolved: 69.7 },
    { name: 'Gemini 3 Pro', org: 'Google DeepMind', resolved: 68.7 },
    { name: 'MiniMax M2.5', org: 'Minimax', resolved: 68.3 },
    { name: 'Kimi K2.5', org: 'Moonshot AI', resolved: 67.3 },
    { name: 'Claude 4.5 Sonnet', org: 'Anthropic', resolved: 67.0 },
    { name: 'GPT 5.2 (high)', org: 'OpenAI', resolved: 66.7 },
    { name: 'GPT 5.2 Codex', org: 'OpenAI', resolved: 66.3 },
    { name: 'Claude 4.5 Haiku', org: 'Anthropic', resolved: 64.7 },
    { name: 'DeepSeek V3.2', org: 'DeepSeek', resolved: 59.0 },
    { name: 'GPT 5 mini', org: 'OpenAI', resolved: 39.7 },
  ],
}

/** The prompt every run got, with the task's issue in place of the placeholder. */
export const TASK_PROMPT = `The repository at /testbed is checked out at the commit an issue was reported against.

<issue>
@PROBLEM_STATEMENT@
</issue>

Change the non-test files under /testbed so that the issue is resolved. The tests
that check the fix are already written and will be added afterwards, so you do not
need to write or change tests. You may run the project's existing tests and your own
scripts. The environment has no internet access; the project's dependencies are
already installed.

Devscriptor's code-intelligence tools are connected and /testbed is already
indexed: load them with select_tools and use them (semantic search, definitions,
references) to find the relevant code before reading files.

Make the smallest change that resolves the issue.`

const RESULTS_RELEASE =
  'https://github.com/vladimirpesic/devscriptor-web/releases/download/swe-bench-multilingual'

/** Every prediction, harness report and trajectory behind the figures above. */
export const BENCHMARK_ARCHIVE = {
  name: 'rusta-devscriptor-swe-bench-multilingual.tar.gz',
  url: `${RESULTS_RELEASE}/rusta-devscriptor-swe-bench-multilingual.tar.gz`,
  sha256Url: `${RESULTS_RELEASE}/rusta-devscriptor-swe-bench-multilingual.tar.gz.sha256`,
  sizeMb: 64,
}

// ─── DeepSWE ───────────────────────────────────────────────────────────────

/** The DeepSWE run: Rusta with Devscriptor and Kimi K3.1 Pro on every task, once. */
export const DEEPSWE = {
  name: 'DeepSWE',
  version: 'v1.1',
  by: 'Datacurve',
  url: 'https://deepswe.datacurve.ai/',
  repoUrl: 'https://github.com/datacurve-ai/deep-swe',
  commit: '0b9fabbb63b9104d678fe965e1632f2dd9eaa2ea',
  tasks: 113,
  repositories: 92,
  languages: ['TypeScript', 'Go', 'Python', 'JavaScript', 'Rust'],
  /** The reference solutions' mean size: lines added, and files changed. */
  solution: { lines: 668, files: 7 },
  runDates: '2–9 December 2026',
  rusta: '1.3.0',
  devscriptor: '1.1.0',
  pier: '0.3.1',
  model: { name: 'Kimi K3.1 Pro', vendor: 'Moonshot AI', modelId: 'k3.1-pro' },
  effort: 'max',
  solved: 85,
  /** The 95 % Wilson interval of the share solved. */
  interval: [0.6652, 0.8226] as [number, number],
  /** Time the agent worked on a task. */
  minutes: { median: 29.8, mean: 33.2, longest: 91 },
  maxTurns: 1000,
  /** Rusta's own limit on a task, before the runner's three hours. */
  timeLimitMinutes: 175,
}

/** Tasks solved by the task's language, as DeepSWE labels it. */
export const DEEPSWE_LANGUAGES: { language: string; tasks: number; solved: number }[] = [
  { language: 'TypeScript', tasks: 35, solved: 27 },
  { language: 'Go', tasks: 34, solved: 26 },
  { language: 'Python', tasks: 34, solved: 25 },
  { language: 'JavaScript', tasks: 5, solved: 3 },
  { language: 'Rust', tasks: 5, solved: 4 },
]

export interface DeepSweEntry {
  name: string
  effort: string
  org: string
  /** Percent of the tasks solved (pass@1). */
  resolved: number
  /** The ± the board gives. */
  margin: number
}

/**
 * The official leaderboard's models at 63 % or more, each at its best effort,
 * as the board showed them on 10 December 2026 (21 models in all). Every one
 * runs in mini-swe-agent.
 */
export const DEEPSWE_LEADERBOARD: { url: string; agent: string; dated: string; models: number; entries: DeepSweEntry[] } = {
  url: 'https://deepswe.datacurve.ai/',
  agent: 'mini-swe-agent',
  dated: 'September 2026',
  models: 21,
  entries: [
    { name: 'GPT-6 Astra', effort: 'xhigh', org: 'OpenAI', resolved: 74, margin: 3 },
    { name: 'Gemini 3.8 Flash', effort: 'high', org: 'Google', resolved: 74, margin: 1 },
    { name: 'Claude Opus 5', effort: 'max', org: 'Anthropic', resolved: 74, margin: 4 },
    { name: 'GPT-5.6 Sol', effort: 'max', org: 'OpenAI', resolved: 73, margin: 3 },
    { name: 'Claude Fable 5', effort: 'xhigh', org: 'Anthropic', resolved: 70, margin: 3 },
    { name: 'GLM-5.3', effort: 'max', org: 'Z.AI', resolved: 69, margin: 3 },
    { name: 'Kimi K3', effort: 'max', org: 'Moonshot AI', resolved: 69, margin: 5 },
    { name: 'Grok 4.6', effort: 'medium', org: 'xAI', resolved: 67, margin: 2 },
    { name: 'GPT-5.6 Luna', effort: 'max', org: 'OpenAI', resolved: 67, margin: 4 },
    { name: 'GPT-5.5', effort: 'xhigh', org: 'OpenAI', resolved: 67, margin: 6 },
    { name: 'Gemini 3.7 Flash', effort: 'medium', org: 'Google', resolved: 65, margin: 3 },
    { name: 'GLM-5.3-Flash', effort: 'max', org: 'Z.AI', resolved: 63, margin: 4 },
    { name: 'DeepSeek V4 Pro', effort: 'max', org: 'DeepSeek', resolved: 63, margin: 6 },
  ],
}

/** The independent tracker of every published DeepSWE score, official or not. */
export const DEEPSWE_TRACKER = {
  url: 'https://www.deepswe.dev/',
  host: 'deepswe.dev',
}

const DEEPSWE_RELEASE = 'https://github.com/vladimirpesic/devscriptor-web/releases/download/deepswe'

/** Every patch, grade and trajectory behind the DeepSWE figures. */
export const DEEPSWE_ARCHIVE = {
  name: 'rusta-devscriptor-deepswe.tar.gz',
  url: `${DEEPSWE_RELEASE}/rusta-devscriptor-deepswe.tar.gz`,
  sha256Url: `${DEEPSWE_RELEASE}/rusta-devscriptor-deepswe.tar.gz.sha256`,
  sizeMb: 72,
}
