'use client'

import type { ReactNode } from 'react'
import { ColorTabs, type ColorTab } from '@/components/color-tabs'

export type VendorId = 'kimi' | 'glm' | 'deepseek'

/** Each vendor's colour: Kimi green, GLM red, DeepSeek blue. */
const VENDORS: (ColorTab & { id: VendorId })[] = [
  {
    id: 'kimi',
    label: 'Kimi',
    note: 'Moonshot AI',
    active: 'data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-300',
    dot: 'bg-emerald-400',
  },
  {
    id: 'glm',
    label: 'GLM',
    note: 'Z.AI',
    active: 'data-[state=active]:bg-red-500/20 data-[state=active]:text-red-300',
    dot: 'bg-red-400',
  },
  {
    id: 'deepseek',
    label: 'DeepSeek',
    note: 'DeepSeek',
    active: 'data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300',
    dot: 'bg-blue-400',
  },
]

/**
 * The vendor selector of the Rusta page: one tab a vendor, and `#kimi`,
 * `#glm` or `#deepseek` in a link opens that vendor's tab.
 */
export function VendorTabs({ panels }: { panels: Record<VendorId, ReactNode> }) {
  return (
    <ColorTabs
      tabs={VENDORS}
      panels={panels}
      label="Provider"
      className="mx-auto max-w-6xl"
      listClassName="sm:grid-cols-3"
    />
  )
}
