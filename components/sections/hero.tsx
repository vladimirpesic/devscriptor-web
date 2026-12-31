'use client'

import { motion } from 'framer-motion'
import { buttonClass } from '@/components/ui/button'
import {
  Sparkles,
  ChevronRight,
  Zap,
  Layers,
  Brain,
  Search,
} from 'lucide-react'
import { RUSTA_VERSION } from '@/lib/github'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg">
      {/* Soft light behind the headline: gradients, not blurred shapes
          (globals.css, Hero glows). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-glow hero-glow-blue" />
        <div className="hero-glow hero-glow-cyan" />
        <div className="hero-glow hero-glow-emerald" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-32">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            <span className="text-white">The Tool Every AI Coder</span>
            <br />
            <span className="text-gradient">Will Thank You For</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl sm:text-2xl text-slate-400 max-w-3xl mx-auto mb-8"
          >
            One portable SQLite file. 26 languages &amp; frameworks. 76 MCP tools with LSP code intelligence.
            Semantic search, relationship mapping, and persistent memory
            for any AI coding agent — analysed on your machine, open source.
          </motion.p>

          {/* Key highlights - 4 main features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-10"
          >
            <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <Zap className="w-6 h-6 text-yellow-400" />
              <span className="text-white font-semibold">76 MCP Tools</span>
              <span className="text-xs text-slate-400 text-center">In Rusta and Claude Code: 6 loaded, 70 on demand</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <Layers className="w-6 h-6 text-purple-400" />
              <span className="text-white font-semibold">LSP Intelligence</span>
              <span className="text-xs text-slate-400">21 Language Servers</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <Brain className="w-6 h-6 text-pink-400" />
              <span className="text-white font-semibold">Context Graph</span>
              <span className="text-xs text-slate-400">AI Memory System</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <Search className="w-6 h-6 text-emerald-400" />
              <span className="text-white font-semibold">Semantic Search</span>
              <span className="text-xs text-slate-400">Vector Embeddings</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="#download"
              className={buttonClass({
                size: 'lg',
                className:
                  'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-8 py-6 text-lg font-semibold shadow-lg shadow-blue-500/25',
              })}
            >
              Download
              <ChevronRight aria-hidden="true" className="ml-2 w-5 h-5" />
            </a>
            <a
              href="#features"
              className={buttonClass({
                size: 'lg',
                variant: 'outline',
                className: 'border-slate-700 hover:bg-slate-800 px-8 py-6 text-lg',
              })}
            >
              <Sparkles aria-hidden="true" className="mr-2 w-5 h-5" />
              Explore Features
            </a>
          </motion.div>

          {/* Rusta pointer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-8"
          >
            <a
              href="#rusta"
              className="group inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm transition-colors hover:bg-amber-500/20"
            >
              <span className="font-semibold text-amber-300">
                Meet Rusta v{RUSTA_VERSION}
              </span>
              <span className="text-slate-400">
                — the coding agent built for Kimi, GLM &amp; DeepSeek
              </span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
