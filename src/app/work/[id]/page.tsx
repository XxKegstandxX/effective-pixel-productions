import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CATEGORY_COLORS, type Project } from '@/components/work/ProjectCard'
import workData from '../../../../content/work/projects.json'

type Shot = { src: string; wide: boolean }
type FullProject = Project & { gallery: Shot[]; summary: string | null }

const projects = workData.projects as FullProject[]
const wrap = 'mx-auto max-w-[1280px] px-5 md:px-[72px]'

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }))
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const p = projects.find((x) => x.id === params.id)
  if (!p) return {}
  return {
    title: `${p.name} | Effective Pixel`,
    description: p.summary ?? `${p.services} for ${p.client}.`,
    openGraph: { images: [p.image ?? ''] },
  }
}

/**
 * Gallery layout: wide (landscape) shots get a full row; square shots sit in pairs.
 * If a square has no square right after it, the next square is pulled forward to pair
 * with it, so nothing gets cropped. A final odd square is shown centered at half width.
 */
function layout(shots: Shot[]) {
  const queue = [...shots]
  const out: { shot: Shot; mode: 'full' | 'half' | 'solo' }[] = []
  while (queue.length) {
    const a = queue.shift()!
    if (a.wide) {
      out.push({ shot: a, mode: 'full' })
      continue
    }
    const j = queue.findIndex((s) => !s.wide)
    if (j === -1) {
      out.push({ shot: a, mode: 'solo' })
    } else {
      const [b] = queue.splice(j, 1)
      out.push({ shot: a, mode: 'half' }, { shot: b, mode: 'half' })
    }
  }
  return out
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const index = projects.findIndex((x) => x.id === params.id)
  if (index === -1) notFound()
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const c = CATEGORY_COLORS[p.category] ?? CATEGORY_COLORS.Photography
  const gallery = p.gallery?.length ? p.gallery : p.image ? [{ src: p.image, wide: false }] : []
  const cover = gallery[0]?.src
  const rest = layout(gallery.slice(1))

  return (
    <>
      {/* Title */}
      <section className={`${wrap} flex flex-col gap-6 pb-12 pt-[clamp(140px,14vw,200px)]`}>
        <Link href="/work" className="text-[15px] font-bold text-ep-silver hover:text-ep-white">
          ← All work
        </Link>
        <div className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-ep-silver">
          <span className={`h-2.5 w-2.5 rounded-[2px] ${c.fill}`} aria-hidden="true" />
          {p.category}
        </div>
        <h1 className="m-0 max-w-[1100px] text-balance text-[clamp(48px,7.5vw,120px)] font-extrabold leading-[0.92] tracking-[-0.045em]">
          {p.name}
        </h1>
        <div className="flex flex-wrap items-baseline gap-x-10 gap-y-3">
          <span className="accent-serif text-ep-silver" style={{ fontSize: 'clamp(24px,2.6vw,34px)' }}>
            for {p.client}
          </span>
          <span className="flex items-center gap-2.5 text-[16px] text-ep-mist">
            <span className={`h-2 w-2 rounded-[2px] ${c.fill}`} aria-hidden="true" />
            {p.services}
          </span>
        </div>
        {p.summary && <p className="m-0 mt-2 max-w-[680px] text-xl leading-relaxed text-ep-mist">{p.summary}</p>}
      </section>

      {/* Cover, full width */}
      {cover && (
        <section className="pb-6">
          <div className="relative mx-auto aspect-[16/9] max-h-[85vh] w-full max-w-[1600px] overflow-hidden bg-ep-charcoal md:aspect-[21/10]">
            <Image src={cover} alt={`${p.name} for ${p.client}`} fill priority sizes="100vw" className="object-cover" />
          </div>
        </section>
      )}

      {/* Rest of the set */}
      {rest.length > 0 && (
        <section className={`${wrap} pb-[clamp(96px,12vw,160px)] pt-6`}>
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map(({ shot, mode }, i) => (
              <div
                key={shot.src}
                className={`relative overflow-hidden rounded-ep bg-ep-charcoal ${
                  mode === 'full'
                    ? 'aspect-[16/10] md:col-span-2'
                    : mode === 'solo'
                      ? 'aspect-square md:col-span-2 md:mx-auto md:w-1/2'
                      : 'aspect-square'
                }`}
              >
                <Image
                  src={shot.src}
                  alt={`${p.name}, photo ${i + 2} of ${gallery.length}`}
                  fill
                  sizes={mode === 'full' ? '(min-width: 1280px) 1136px, 100vw' : '(min-width: 768px) 50vw, 100vw'}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Next project */}
      <section className="border-t border-ep-graphite">
        <Link
          href={`/work/${next.id}`}
          className={`${wrap} group flex flex-wrap items-center justify-between gap-8 py-[clamp(64px,8vw,112px)] text-ep-white`}
        >
          <div className="flex flex-col gap-3">
            <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-ep-silver">Next project</span>
            <span className="text-[clamp(36px,5vw,72px)] font-extrabold leading-none tracking-[-0.04em] transition-colors group-hover:text-ep-accent-light">
              {next.name} <span aria-hidden="true">→</span>
            </span>
          </div>
          {next.image && (
            <div className="relative h-32 w-48 overflow-hidden rounded-ep md:h-40 md:w-60">
              <Image src={next.image} alt="" fill sizes="240px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
          )}
        </Link>
      </section>

      {/* Closing */}
      <section className="border-t border-ep-graphite pb-[clamp(72px,8vw,120px)] pt-[clamp(96px,12vw,160px)]">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-10`}>
          <h2 className="m-0 text-[clamp(52px,8vw,128px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
            Your product <span className="accent-serif text-consult-text">next?</span>
          </h2>
          <Link href="/contact" className="btn-primary">
            Start a project
          </Link>
        </div>
      </section>
    </>
  )
}
