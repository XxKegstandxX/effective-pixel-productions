import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import WorkGrid from '@/components/work/WorkGrid'
import type { Project } from '@/components/work/ProjectCard'
import workData from '../../../content/work/projects.json'

export const metadata: Metadata = {
  title: 'Work | Effective Pixel',
  description: 'Product photography, sets, video and post for toy, game and consumer brands.',
}

const wrap = 'mx-auto max-w-[1280px] px-5 md:px-[72px]'

export default function Work() {
  const projects = workData.projects as Project[]
  const featured = projects.find((p) => p.id === workData.featured) ?? projects[0]

  return (
    <>
      {/* Opener */}
      <section className={`${wrap} flex flex-col gap-7 pb-14 pt-[clamp(140px,14vw,220px)]`}>
        <div className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-ep-silver">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-produce" aria-hidden="true" />
          Selected work
        </div>
        <h1 className="m-0 text-[clamp(56px,10vw,160px)] font-extrabold leading-[0.88] tracking-[-0.05em]">
          The <span className="accent-serif text-produce-text">work.</span>
        </h1>
        <p className="m-0 max-w-[560px] text-xl leading-relaxed text-ep-mist">
          Product photography, sets, video and post for toy, game and consumer brands. Every project here was planned,
          shot and delivered by our crew.
        </p>
      </section>

      {/* Featured project */}
      {featured && (
        <section className="pb-[clamp(80px,10vw,140px)]">
          <Link href={`/work/${featured.id}`} className="group block text-ep-white">
            <div className="overflow-hidden">
              <div className="relative flex aspect-[21/9] min-h-[260px] items-end border-y border-ep-graphite bg-ep-charcoal px-5 py-6 text-xs font-bold uppercase tracking-[0.18em] text-ep-gray transition-transform duration-700 group-hover:scale-[1.02] md:px-[72px]">
                {featured.image ? (
                  <Image src={workData.featuredImage ?? featured.image} alt={`${featured.name} for ${featured.client}`} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: workData.featuredPosition ?? '50% 50%' }} />
                ) : (
                  'Featured project image coming soon'
                )}
              </div>
            </div>
            <div className={`${wrap} flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 pt-7`}>
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-3">
                <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-consult-text">Featured</span>
                <span className="text-[clamp(32px,4vw,56px)] font-extrabold leading-none tracking-[-0.035em]">{featured.name}</span>
                <span className="accent-serif text-[clamp(24px,2.6vw,34px)] text-ep-silver">for {featured.client}</span>
              </div>
              <span className="text-base font-bold text-ep-accent-light">View project →</span>
            </div>
          </Link>
        </section>
      )}

      {/* All projects */}
      <section className={`${wrap} pb-[clamp(96px,12vw,160px)]`}>
        <WorkGrid projects={projects} />
      </section>

      {/* Closing */}
      <section className="border-t border-ep-graphite pb-[clamp(72px,8vw,120px)] pt-[clamp(96px,12vw,160px)]">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-10`}>
          <h2 className="m-0 text-[clamp(52px,8vw,128px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
            Your product <span className="accent-serif text-consult-text">next?</span>
          </h2>
          <div className="flex max-w-[420px] flex-col gap-4">
            <p className="m-0 text-lg leading-relaxed text-ep-silver">
              Tell us what you&apos;re launching and where the images need to live. We&apos;ll take it from there.
            </p>
            <Link href="/#contact" className="btn-primary self-start">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
