'use client'

import { useState } from 'react'
import ProjectCard, { type Project } from '@/components/work/ProjectCard'

const FILTERS = [
  { label: 'All', dot: 'bg-ep-white' },
  { label: 'Photography', dot: 'bg-consult' },
  { label: 'Set design', dot: 'bg-produce' },
  { label: 'Video', dot: 'bg-manage' },
  { label: 'Retouching', dot: 'bg-deliver' },
]

/** Category filter buttons + the staggered project collage. */
export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [cat, setCat] = useState('All')
  const shown = projects.filter((p) => cat === 'All' || p.category === cat)

  return (
    <>
      <div role="group" aria-label="Filter projects by type" className="mb-14 flex flex-wrap gap-2.5">
        {FILTERS.filter((f) => f.label === 'All' || projects.some((p) => p.category === f.label)).map((f) => {
          const on = cat === f.label
          return (
            <button
              key={f.label}
              type="button"
              onClick={() => setCat(f.label)}
              aria-pressed={on}
              className={`inline-flex h-11 items-center gap-2 rounded-ep border px-[18px] text-[15px] font-bold transition-colors ${
                on ? 'border-ep-white bg-ep-white text-ep-black' : 'border-ep-line-strong text-ep-white hover:border-ep-silver'
              }`}
            >
              <span className={`h-2 w-2 rounded-[2px] ${on && f.label === 'All' ? 'bg-ep-black' : f.dot}`} aria-hidden="true" />
              {f.label}
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
      </p>

      {shown.length ? (
        <div className="flex flex-wrap items-start gap-x-8 gap-y-16">
          {shown.map((p) => (
            <ProjectCard key={p.id} p={p} index={projects.indexOf(p)} useOffset={cat === 'All'} />
          ))}
        </div>
      ) : (
        <p className="text-lg text-ep-silver">No {cat.toLowerCase()} projects yet.</p>
      )}
    </>
  )
}
