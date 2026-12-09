'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '@/app/data/projects'
import { cn } from '@/lib/utils'
import ProjectCard from './project-card'

const CATEGORIES = ['All', 'AI & LLM', 'Dashboards & Data', 'Automation', 'Full-Stack', 'Cloud & Infrastructure'] as const
type Category = typeof CATEGORIES[number]

const TYPES = [
  { value: 'All', label: 'All types' },
  { value: 'commercial', label: 'Commercial project' },
  { value: 'personal', label: 'Personal project' },
] as const
type TypeFilter = typeof TYPES[number]['value']

function FilterChip({ label, active, onClick, tag }: { label: string; active: boolean; onClick: () => void; tag: string }) {
  return (
    <button
      onClick={onClick}
      data-umami-event="Filter Click"
      data-umami-event-tag={tag}
      className={cn(
        'text-xs font-mono px-3 py-2.5 rounded-full border transition-colors whitespace-nowrap',
        active
          ? 'bg-clay-500 text-white border-clay-500'
          : 'bg-transparent text-foreground/55 border-border hover:border-clay-500/30 hover:text-foreground/80'
      )}
    >
      {label}
    </button>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [activeType, setActiveType] = useState<TypeFilter>('commercial')

  const filtered = useMemo(() => {
    const base = projects.filter((p) =>
      (activeCategory === 'All' || p.category === activeCategory) &&
      (activeType === 'All' || p.type === activeType)
    )
    return [...base].sort((a, b) => (b.highlight ? 1 : 0) - (a.highlight ? 1 : 0))
  }, [activeCategory, activeType])

  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-16">
      <div className="flex items-baseline justify-between mb-8">
        <h2 className="text-xl font-display font-medium text-foreground">Projects</h2>
        <motion.span
          key={filtered.length}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="text-xs text-muted-foreground font-mono uppercase tracking-wide"
        >
          {filtered.length} shown
        </motion.span>
      </div>

      <div className="flex flex-col gap-2 mb-10">
        {[
          TYPES.map((t) => (
            <FilterChip key={t.value} label={t.label} tag={t.label} active={activeType === t.value} onClick={() => setActiveType(t.value)} />
          )),
          CATEGORIES.map((cat) => (
            <FilterChip key={cat} label={cat} tag={cat} active={activeCategory === cat} onClick={() => setActiveCategory(cat)} />
          )),
        ].map((chips, i) => (
          <div key={i} className="flex gap-2 overflow-x-auto pb-1 -mx-6 px-6 flex-nowrap sm:flex-wrap sm:overflow-x-visible sm:pb-0 sm:mx-0 sm:px-0">
            {chips}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-sm text-muted-foreground font-mono mb-3">No projects in this category.</p>
          <button
            onClick={() => { setActiveCategory('All'); setActiveType('All') }}
            className="text-xs text-clay-500 hover:text-clay-600 transition-colors font-mono"
          >
            Clear filter →
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={project.highlight ? 'md:col-span-2' : undefined}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
