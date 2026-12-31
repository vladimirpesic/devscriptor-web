'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { buttonClass } from '@/components/ui/button'
import {
  Bot,
  Brain,
  Lock,
  Server,
  ChevronRight,
  Download,
  Cpu,
  KeyRound,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { RUSTA_VERSION } from '@/lib/github'
import { LICENSE_SPDX } from '@/lib/licensing'
import { RustaLogo } from '@/components/rusta-logo'

const pillars = [
  {
    icon: Sparkles,
    title: 'Kimi, GLM and DeepSeek, natively',
    desc: 'Defaults to each vendor’s coding model; --model overrides, and each model’s limits come from the vendor’s live list.',
  },
  {
    icon: Brain,
    title: 'Preserved Thinking',
    desc: 'Reasoning carries across turns; Rusta translates each vendor’s spelling.',
  },
  {
    icon: Server,
    title: 'Devscriptor, auto-wired',
    desc: 'Registers Devscriptor’s 76 MCP tools on first run — 6 at hand, 70 on demand — and language servers check each file the agent writes.',
  },
  {
    icon: KeyRound,
    title: 'The right key, the right door',
    desc: 'rusta init asks which provider and key you hold, verifies the key, and routes it to the right endpoint.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe in any repo',
    desc: 'A cloned repository’s .rusta.toml cannot start servers or loosen permissions until you trust the folder.',
  },
  {
    icon: Lock,
    title: 'Open weights, on-prem',
    desc: 'Open weights exist for the models Rusta runs; point --provider openai --base-url at your own server and the whole stack stays in your perimeter.',
  },
]

export function Rusta() {
  return (
    <section id="rusta" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/10 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <Card className="overflow-hidden border-amber-500/20 bg-gradient-to-br from-amber-950/30 via-slate-900/50 to-slate-950">
            <CardContent className="p-8 sm:p-12">
              {/* Header */}
              <div className="mb-10 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <RustaLogo className="mx-auto mb-6 h-28 w-28 drop-shadow-[0_8px_24px_rgba(245,158,11,0.25)] sm:h-32 sm:w-32" />
                  <Badge className="mb-4 border-amber-500/30 bg-amber-500/20 text-amber-300">
                    <Bot className="mr-1 h-3 w-3" />
                    Companion tool · Rusta v{RUSTA_VERSION}
                  </Badge>
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl"
                >
                  <span className="text-white">Meet </span>
                  <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
                    Rusta
                  </span>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mx-auto max-w-2xl text-lg text-slate-400"
                >
                  A native Rust coding agent that speaks Kimi, GLM and DeepSeek — and wires
                  Devscriptor in on first run.
                </motion.p>
              </div>

              {/* Pillars */}
              <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pillars.map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 p-5"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                      <p.icon className="h-5 w-5 text-amber-400" />
                    </div>
                    <h3 className="mb-2 font-semibold text-white">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-400">{p.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Highlights + CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="flex flex-wrap justify-center gap-2 text-xs">
                  {['Native Rust', 'Kimi · GLM · DeepSeek · OpenAI', '26 built-in tools', 'Sub-agents & swarms', LICENSE_SPDX].map(
                    (chip) => (
                      <span
                        key={chip}
                        className="flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-slate-400"
                      >
                        <Cpu className="h-3 w-3 text-amber-400" />
                        {chip}
                      </span>
                    )
                  )}
                </div>
                <div className="flex w-full max-w-2xl flex-col gap-3 sm:flex-row">
                  <a
                    href="/rusta/"
                    className={buttonClass({
                      size: 'lg',
                      className:
                        'flex-1 bg-gradient-to-r from-amber-600 to-orange-600 font-semibold text-white shadow-lg shadow-amber-500/20 hover:from-amber-500 hover:to-orange-500',
                    })}
                  >
                    Explore Rusta
                    <ChevronRight aria-hidden="true" className="ml-1 h-4 w-4" />
                  </a>
                  <a
                    href="/download/#rusta"
                    className={buttonClass({
                      size: 'lg',
                      variant: 'outline',
                      className: 'flex-1 border-slate-700 hover:bg-slate-800',
                    })}
                  >
                    <Download aria-hidden="true" className="mr-2 h-4 w-4" />
                    Download Rusta
                  </a>
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
