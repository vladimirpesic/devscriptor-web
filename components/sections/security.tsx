'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { LearnMoreButton } from '@/components/learn-more-button'
import {
  Shield,
  Lock,
  Server,
  WifiOff
} from 'lucide-react'

const securityFeatures = [
  { icon: Lock, title: 'Local-First Analysis' },
  { icon: Server, title: 'Single SQLite File' },
  { icon: WifiOff, title: 'Air-gapped Ready' },
  { icon: Shield, title: 'No Telemetry' },
]

export function Security() {
  return (
    <section id="security" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/10 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4 bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
              <Shield className="w-3 h-3 mr-1" />
              Security First
            </Badge>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          >
            <span className="text-white">Private</span>{' '}
            <span className="text-gradient">by Design</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-400 mb-6"
          >
            100% local processing. No telemetry. Your AI agent sends what it reads to the model you
            choose for it; with a local model, nothing leaves your machine.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <LearnMoreButton href="/security/" variant="outline" text="Security & Privacy" />
          </motion.div>
        </div>

        {/* Security highlights */}
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-4 py-2.5"
            >
              <feature.icon className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-slate-300">{feature.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
