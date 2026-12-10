'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

export interface ColorTab {
  id: string
  label: string
  /** A few words beside the label, from the `sm` breakpoint up. */
  note?: string
  /** The selected tab's colours, as `data-[state=active]:` classes. */
  active: string
  /** The dot's colour. */
  dot: string
}

/**
 * A row of colour-coded tabs. Every panel is in the page's HTML (an inactive
 * one hidden). The URL's fragment picks the panel shown: a tab's id (`#kimi`),
 * or the id of an element inside a panel (`#data`), which is then scrolled to.
 * Choosing a tab writes its id to the fragment, so a link can open it directly.
 */
export function ColorTabs({
  tabs,
  panels,
  label,
  className,
  frame,
  listClassName,
}: {
  tabs: ColorTab[]
  panels: Record<string, ReactNode>
  /** The tab row's accessible name. */
  label: string
  className?: string
  /** Classes of a block around the tab row, such as its width and padding. */
  frame?: string
  listClassName?: string
}) {
  const [selected, setSelected] = useState(tabs[0].id)

  useEffect(() => {
    // A hidden panel cannot be scrolled to on load, so the browser leaves a
    // link to it at the top: once its panel is shown, bring it into view.
    const fromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      if (!hash) return
      const owner = document.getElementById(hash)?.closest<HTMLElement>('[data-color-tab]')?.dataset.colorTab
      if (!owner) return
      setSelected(owner)
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const choose = (value: string) => {
    if (!tabs.some((t) => t.id === value)) return
    setSelected(value)
    window.history.replaceState(null, '', `#${value}`)
  }

  const list = (
    <TabsList
      aria-label={label}
      className={cn(
        'mb-10 grid h-auto w-full grid-cols-1 gap-1 border border-slate-800 bg-slate-900/50 p-1',
        listClassName
      )}
    >
      {tabs.map((t) => (
        <TabsTrigger key={t.id} value={t.id} className={`py-2.5 ${t.active}`}>
          <span className={`mr-2 h-2 w-2 flex-shrink-0 rounded-full ${t.dot}`} />
          {t.label}
          {t.note && (
            <span className="ml-2 hidden text-xs font-normal text-slate-400 sm:inline">{t.note}</span>
          )}
        </TabsTrigger>
      ))}
    </TabsList>
  )

  return (
    <Tabs value={selected} onValueChange={choose} className={className}>
      {frame ? <div className={frame}>{list}</div> : list}
      {tabs.map((t) => (
        <TabsContent key={t.id} value={t.id} className="mt-0">
          <div id={t.id} data-color-tab={t.id} className="scroll-mt-24">
            {panels[t.id]}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
