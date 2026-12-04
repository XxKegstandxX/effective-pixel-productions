import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import MemberCard from '@/components/team/MemberCard'
import vendorData from '../../../content/team/vendors.json'

export const metadata: Metadata = {
  title: 'Team | Effective Pixel',
  description:
    'Photographers, producers, set designers, stylists, hair and makeup artists and a sculptor. The crew behind Effective Pixel.',
}

// One brand color per crew section, cycling through the four squares.
const COLORS = [
  { fill: 'bg-consult', text: 'text-consult-text' },
  { fill: 'bg-produce', text: 'text-produce-text' },
  { fill: 'bg-manage', text: 'text-manage-text' },
  { fill: 'bg-deliver', text: 'text-deliver-text' },
]

const wrap = 'mx-auto max-w-[1280px] px-5 md:px-[72px]'

export default function Team() {
  const lead = vendorData.studioLead

  return (
    <>
      {/* Opener */}
      <section className={`${wrap} flex flex-col gap-7 pb-[clamp(64px,8vw,120px)] pt-[clamp(140px,14vw,220px)]`}>
        <div className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-ep-silver">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-deliver" aria-hidden="true" />
          The crew
        </div>
        <h1 className="m-0 max-w-[1100px] text-[clamp(56px,9vw,140px)] font-extrabold leading-[0.9] tracking-[-0.045em]">
          The people <span className="accent-serif text-deliver-text">behind</span> the shots.
        </h1>
        <p className="m-0 max-w-[620px] text-xl leading-relaxed text-ep-mist">
          Photographers, producers, set designers, stylists, hair and makeup artists and a sculptor. For every job, we put
          together the crew that fits it.
        </p>
      </section>

      {/* Founder */}
      <section className={`${wrap} pb-[clamp(96px,12vw,160px)]`}>
        <div className="flex flex-wrap items-center gap-[clamp(32px,6vw,88px)]">
          <div className="relative w-full max-w-[520px] flex-[1_1_380px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-ep-lg">
              <Image
                src={`/images/headshots/${lead.photo}`}
                alt={`Portrait of ${lead.name}`}
                fill
                priority
                sizes="(min-width: 768px) 520px, 100vw"
                className="object-cover"
              />
            </div>
            <span aria-hidden="true" className="absolute -bottom-[18px] -right-[18px] h-16 w-16 rounded-ep bg-deliver" />
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
            <div className="text-[13px] font-bold uppercase tracking-[0.2em] text-ep-silver">Founder</div>
            <h2 className="m-0 text-[clamp(48px,6vw,88px)] font-extrabold leading-[0.92] tracking-[-0.04em]">{lead.name}</h2>
            <div className="accent-serif text-produce-text" style={{ fontSize: 28 }}>
              {lead.title}
            </div>
            <p className="m-0 max-w-[560px] text-[19px] leading-relaxed text-ep-mist">{lead.bio}</p>
          </div>
        </div>
      </section>

      {/* Crew sections */}
      {vendorData.categories.map((c, i) => {
        const color = COLORS[i % COLORS.length]
        return (
          <section key={c.id} className="border-t border-ep-graphite" aria-labelledby={`cat-${c.id}`}>
            <div className={`${wrap} flex flex-wrap gap-x-16 gap-y-10 py-[clamp(56px,7vw,96px)]`}>
              <div className="flex max-w-[340px] flex-[1_1_260px] flex-col gap-3.5">
                <div className="flex items-center gap-3">
                  <span className={`h-3.5 w-3.5 rounded-[3px] ${color.fill}`} aria-hidden="true" />
                  <span className={`text-sm font-bold ${color.text}`}>{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h2 id={`cat-${c.id}`} className="m-0 text-[clamp(36px,4vw,52px)] font-extrabold leading-none tracking-[-0.035em]">
                  {c.title}
                </h2>
                <p className="accent-serif m-0 leading-snug text-ep-silver" style={{ fontSize: 22 }}>
                  {c.description}
                </p>
              </div>
              <div className="grid min-w-0 flex-[999_1_560px] grid-cols-[repeat(auto-fill,minmax(230px,1fr))] items-start gap-x-7 gap-y-10">
                {c.vendors.map((m) => (
                  <MemberCard
                    key={m.id}
                    m={{ id: m.id, name: m.name, role: m.role, bio: m.bio, photo: m.photo ?? null }}
                    roleColor={color.text}
                    dotColor={color.fill}
                  />
                ))}
              </div>
            </div>
          </section>
        )
      })}

      {/* Closing */}
      <section className="border-t border-ep-graphite pb-[clamp(72px,8vw,120px)] pt-[clamp(96px,12vw,160px)]">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-10`}>
          <h2 className="m-0 text-[clamp(52px,8vw,128px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
            Need a <span className="accent-serif text-consult-text">crew?</span>
          </h2>
          <div className="flex max-w-[420px] flex-col gap-4">
            <p className="m-0 text-lg leading-relaxed text-ep-silver">
              Tell us about the project and we&apos;ll put the right people on it.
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
