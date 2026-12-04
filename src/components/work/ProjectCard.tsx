import Image from 'next/image'
import Link from 'next/link'

export type Project = {
  id: string
  name: string
  client: string
  category: string
  services: string
  image: string | null
  ratio: string
  flex: string
  offset: number
}

// Category → brand color (fill for the dot, text for the number)
export const CATEGORY_COLORS: Record<string, { fill: string; text: string }> = {
  Photography: { fill: 'bg-consult', text: 'text-consult-text' },
  'Set design': { fill: 'bg-produce', text: 'text-produce-text' },
  Video: { fill: 'bg-manage', text: 'text-manage-text' },
  Retouching: { fill: 'bg-deliver', text: 'text-deliver-text' },
}

export default function ProjectCard({ p, index, useOffset = true }: { p: Project; index: number; useOffset?: boolean }) {
  const c = CATEGORY_COLORS[p.category] ?? CATEGORY_COLORS.Photography
  return (
    <Link
      href={`/work/${p.id}`}
      className="group flex min-w-0 flex-col gap-4 text-ep-white"
      style={{ flex: p.flex, marginTop: useOffset ? `clamp(0px, ${p.offset / 14.4}vw, ${p.offset}px)` : 0 }}
    >
      <div className="overflow-hidden rounded-ep">
        <div
          className="relative flex items-end rounded-ep border border-ep-graphite bg-ep-charcoal p-4 text-xs font-bold uppercase tracking-[0.18em] text-ep-gray transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ aspectRatio: p.ratio }}
        >
          {p.image ? (
            <Image src={p.image} alt={`${p.name} for ${p.client}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          ) : (
            'Project image coming soon'
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
          <span className={`text-[13px] font-bold ${c.text}`}>{String(index + 1).padStart(2, '0')}</span>
          <span className="text-xl font-extrabold tracking-[-0.02em]">{p.name}</span>
          <span className="accent-serif text-ep-silver" style={{ fontSize: 20 }}>
            for {p.client}
          </span>
        </div>
        <div className="flex items-center gap-2.5 text-sm text-ep-silver">
          <span className={`h-2 w-2 rounded-[2px] ${c.fill}`} aria-hidden="true" />
          {p.services}
        </div>
      </div>
    </Link>
  )
}
