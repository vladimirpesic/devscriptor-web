'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LearnMoreButton } from '@/components/learn-more-button'
import {
  Database,
  Globe,
  Brain,
  Shield,
  Cpu,
  Layers,
} from 'lucide-react'

const features = [
  {
    icon: Cpu,
    title: 'Built in Rust',
    description: 'High-performance, multi-threaded parsing with memory safety and zero-cost abstractions.',
    accent: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
  },
  {
    icon: Database,
    title: 'Single SQLite Database',
    description: 'All codebase knowledge in one portable file with SQL querying and vector search.',
    accent: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
  },
  {
    icon: Layers,
    title: 'LSP Code Intelligence',
    description: '38 LSP tools backed by 21 language servers, found on your system or installed when you ask.',
    accent: 'text-violet-400',
    bgColor: 'bg-violet-500/10',
  },
  {
    icon: Globe,
    title: '26 Languages & Frameworks',
    description: 'Tree-sitter parsing for web, systems, JVM, .NET, mobile, and the Vue & Svelte frameworks.',
    accent: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
  },
  {
    icon: Brain,
    title: 'Context Graph Memory',
    description: 'AI agents that remember across sessions with 9 structured note types.',
    accent: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
  },
  {
    icon: Shield,
    title: '100% Local & Private',
    description: 'Devscriptor never sends your code anywhere: no telemetry, no backend. The network is used only to download the embedding model once and the language servers you ask for.',
    accent: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
}

export function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          >
            <span className="text-gradient">Built for AI-Assisted</span>
            <br />
            <span className="text-white">Development</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-400 mb-6"
          >
            A Rust toolkit that turns your codebase into an AI-navigable knowledge graph —
            here are the essentials, with all thirteen features on the features page
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <LearnMoreButton href="/features/" variant="outline" text="All 13 features" />
          </motion.div>
        </div>

        {/* Features grid - the essentials; every feature is on the features page */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors group">
                <CardHeader className="pb-3">
                  <div className={`w-10 h-10 rounded-xl ${feature.bgColor} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-5 h-5 ${feature.accent}`} />
                  </div>
                  <CardTitle className="text-base text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
