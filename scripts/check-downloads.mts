/**
 * Pre-deploy gate: every download, source and data link the site generates must be live.
 *
 * This imports the *real* `getReleaseInfo()` from lib/github.ts rather than
 * re-deriving the URLs. That matters: a checker with its own copy of the naming
 * scheme can pass while the site 404s (and vice versa). There is exactly one
 * source of truth, and this asserts against it.
 *
 * Guards the failure mode where a product ships a new version and the version
 * in lib/github.ts is not bumped, or is bumped before the release is published —
 * leaving download buttons pointing at a file that does not exist.
 *
 * A link that fails transiently — 429, a 5xx, a timeout, a dropped connection —
 * is tried again before it counts as broken: GitHub's own pages answer 503 now
 * and then, and that says nothing about the link.
 *
 * Run:  npm run check:downloads
 * Skip: SKIP_DOWNLOAD_CHECK=1  (offline / emergency deploys)
 */

import { readFileSync, existsSync } from 'node:fs'
import { PRODUCTS, getReleaseInfo, licenseUrl, repoUrl, type ProductId } from '../lib/github.ts'
import { BENCHMARK_ARCHIVE, DEEPSWE_ARCHIVE } from '../lib/benchmarks.ts'
import { supportNav } from '../lib/support.ts'

const TIMEOUT_MS = 15_000

/** The waits before each retry of a link that failed transiently. */
const RETRY_DELAYS_MS = [2_000, 5_000, 10_000]

/** The longest Retry-After the check waits for. */
const MAX_RETRY_AFTER_MS = 30_000

/**
 * The products' Cargo.toml in sibling checkouts, for an early version-drift
 * warning when they are checked out locally. Resolved relative to this file
 * (scripts/), so `../../` lands beside devscriptor-web; the first that exists
 * is read, and none is needed (CI has none).
 */
const CARGO_TOML: Record<ProductId, string[]> = {
  devscriptor: ['../../devscriptor/Cargo.toml'],
  rusta: ['../../rusta/Cargo.toml'],
}

interface Result {
  url: string
  name: string
  status: number | string
  ok: boolean
  /** Whether the failure says the server could not answer now, not that the link is broken. */
  transient?: boolean
  /** How long the server asked to wait before the next try (Retry-After). */
  retryAfterMs?: number
  /** The requests it took. */
  attempts?: number
}

/** A status that says the server could not answer now: too many requests, or a server error. */
function isTransient(status: number): boolean {
  return status === 429 || status >= 500
}

/** The wait a response asks for in seconds (Retry-After), up to MAX_RETRY_AFTER_MS. */
function retryAfter(res: Response): number | undefined {
  const seconds = Number(res.headers.get('retry-after') ?? Number.NaN)
  return seconds > 0 ? Math.min(seconds * 1000, MAX_RETRY_AFTER_MS) : undefined
}

/** `check`, made again after each of RETRY_DELAYS_MS while it fails transiently. */
async function withRetries(check: () => Promise<Result>): Promise<Result> {
  let result = await check()
  let attempts = 1
  for (const delay of RETRY_DELAYS_MS) {
    if (result.ok || !result.transient) break
    await new Promise((resolve) => setTimeout(resolve, result.retryAfterMs ?? delay))
    result = await check()
    attempts++
  }
  return { ...result, attempts }
}

/** A HEAD request, following redirects (GitHub sends release files elsewhere). */
function head(url: string, name = url.split('/').pop() ?? url): Promise<Result> {
  return withRetries(async () => {
    try {
      const res = await fetch(url, {
        method: 'HEAD',
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      return {
        url,
        name,
        status: res.status,
        ok: res.ok,
        transient: isTransient(res.status),
        retryAfterMs: retryAfter(res),
      }
    } catch (err) {
      const reason = err instanceof Error ? err.name : 'ERROR'
      return { url, name, status: reason, ok: false, transient: true }
    }
  })
}

/**
 * Validate a GitHub Sponsors link.
 *
 * A HEAD or a status alone proves nothing here: while the Sponsors profile is
 * not published, github.com/sponsors/<account> redirects to the account's
 * profile, which answers 200. Only a GET that follows redirects and stays on
 * the Sponsors page proves sponsoring is open. So the assertion is "resolved
 * onto the Sponsors page", not merely "responded 200".
 */
function sponsors(link: { label: string; href: string }): Promise<Result> {
  return withRetries(async () => {
    try {
      const res = await fetch(link.href, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      const onSponsorsPage = res.ok && new URL(res.url).pathname === new URL(link.href).pathname
      return {
        url: link.href,
        name: link.label,
        status: onSponsorsPage ? res.status : `${res.status} → ${res.url}`,
        ok: onSponsorsPage,
        transient: isTransient(res.status),
        retryAfterMs: retryAfter(res),
      }
    } catch (err) {
      const reason = err instanceof Error ? err.name : 'ERROR'
      return { url: link.href, name: link.label, status: reason, ok: false, transient: true }
    }
  })
}

/** Warn if the site's pinned version has drifted from the crate's Cargo.toml. */
function checkVersionDrift(product: ProductId): string | null {
  const path = CARGO_TOML[product]
    .map((p) => new URL(p, import.meta.url).pathname)
    .find((p) => existsSync(p))
  if (!path) return null

  const cargo = readFileSync(path, 'utf8')
  const match = cargo.match(/^version\s*=\s*"([^"]+)"/m)
  if (!match) return null

  const crateVersion = match[1]
  const siteVersion = PRODUCTS[product].version
  if (crateVersion === siteVersion) return null

  return `${PRODUCTS[product].name}: site pins ${siteVersion}, but Cargo.toml says ${crateVersion}`
}

/** Print each result, with its tries when it took more than one; returns how many failed. */
function report(results: Result[]): number {
  let failed = 0
  for (const r of results) {
    const tries = (r.attempts ?? 1) > 1 ? `  (${r.attempts} tries)` : ''
    if (r.ok) {
      console.log(`    ✅ ${r.status}  ${r.name}${tries}`)
    } else {
      console.log(`    ❌ ${r.status}  ${r.name}${tries}`)
      console.log(`           ${r.url}`)
      failed++
    }
  }
  return failed
}

async function main() {
  if (process.env.SKIP_DOWNLOAD_CHECK) {
    console.log('⏭  SKIP_DOWNLOAD_CHECK set — skipping download link check.\n')
    return
  }

  const products = Object.keys(PRODUCTS) as ProductId[]

  console.log('\n  Checking every download and source link the site generates')
  console.log('  ────────────────────────────────────────────────────────\n')

  let failed = 0
  let links = 0

  for (const product of products) {
    const release = getReleaseInfo(product)
    console.log(`  ${PRODUCTS[product].name} ${release.version}`)

    // The repository, its license, the release page, then every archive with
    // its .sha256: the install commands download both, so a missing checksum
    // breaks them as surely as a missing archive.
    const results = await Promise.all([
      head(repoUrl(product), 'repository'),
      head(licenseUrl(product), 'LICENSE'),
      head(release.releaseUrl, `release v${release.version}`),
      ...release.assets.flatMap((a) => [head(a.url), head(`${a.url}.sha256`)]),
    ])
    links += results.length
    failed += report(results)

    const drift = checkVersionDrift(product)
    if (drift) console.log(`    ⚠️  ${drift}`)

    console.log()
  }

  // The archives the benchmarks page offers, and their checksums.
  console.log('  Benchmark data')
  const data = await Promise.all([
    head(DEEPSWE_ARCHIVE.url),
    head(DEEPSWE_ARCHIVE.sha256Url),
    head(BENCHMARK_ARCHIVE.url),
    head(BENCHMARK_ARCHIVE.sha256Url),
  ])
  links += data.length
  failed += report(data)
  console.log()

  // The GitHub Sponsors links of the optional support. Same gate: a broken
  // one blocks deploy.
  console.log('  Support links (GitHub Sponsors)')
  const support = await Promise.all(supportNav.map(sponsors))
  failed += report(support)
  console.log()

  if (failed > 0) {
    console.error(`  ❌ ${failed} link(s) are broken. Refusing to deploy.`)
    console.error(`     Downloads: fix the version in lib/github.ts or publish the release.`)
    console.error(`     Benchmark: upload the archives named in lib/benchmarks.ts to their releases.`)
    console.error(`     Support:   publish the GitHub Sponsors profile, so its page no longer redirects.\n`)
    process.exit(1)
  }

  console.log(`  ✅ All ${links} release, source and data links + ${support.length} support links are live.\n`)
}

main().catch((err) => {
  console.error('\n  ❌ Download check failed to run:', err)
  process.exit(1)
})
