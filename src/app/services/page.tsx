import type { Metadata } from 'next'
import Link from 'next/link'
import serviceData from '../../../content/home/services.json'

export const metadata: Metadata = {
  title: 'Services | Effective Pixel',
  description:
    'Consult, produce, manage and deliver. Creative direction, photography and video, set design, styling, production management and retouching under one roof.',
}

const COLORS: Record<string, { fill: string; text: string }> = {
  consult: { fill: 'bg-consult', text: 'text-consult-text' },
  produce: { fill: 'bg-produce', text: 'text-produce-text' },
  manage: { fill: 'bg-manage', text: 'text-manage-text' },
  deliver: { fill: 'bg-deliver', text: 'text-deliver-text' },
}

const wrap = 'mx-auto max-w-[1280px] px-5 md:px-[72px]'

export default function Services() {
  const services = serviceData.services

  return (
    <>
      {/* Opener */}
      <section className={`${wrap} flex flex-col gap-7 pb-[clamp(64px,8vw,120px)] pt-[clamp(140px,14vw,220px)]`}>
        <div className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-ep-silver">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-consult" aria-hidden="true" />
          Services
        </div>
        <h1 className="m-0 text-[clamp(56px,10vw,160px)] font-extrabold leading-[0.88] tracking-[-0.05em]">
          What we <span className="accent-serif text-consult-text">do.</span>
        </h1>
        <p className="m-0 max-w-[620px] text-xl leading-relaxed text-ep-mist">
          Hire us for one piece or hand us the whole project. Either way, you get one team and one point of contact from
          kickoff to delivery.
        </p>
        {/* Jump links, one per pillar */}
        <nav aria-label="Services" className="mt-4 flex flex-wrap gap-2.5">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex h-11 items-center gap-2 rounded-ep border border-ep-line-strong px-[18px] text-[15px] font-bold text-ep-white transition-colors hover:border-ep-silver"
            >
              <span className={`h-2 w-2 rounded-[2px] ${COLORS[s.id].fill}`} aria-hidden="true" />
              {s.name}
            </a>
          ))}
        </nav>
      </section>

      {/* One section per pillar */}
      {services.map((s, i) => {
        const c = COLORS[s.id]
        return (
          <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-ep-graphite" aria-labelledby={`h-${s.id}`}>
            <div className={`${wrap} flex flex-wrap gap-x-16 gap-y-12 py-[clamp(64px,8vw,120px)]`}>
              <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5 md:max-w-[460px]">
                <div className="flex items-center gap-3">
                  <span className={`h-3.5 w-3.5 rounded-[3px] ${c.fill}`} aria-hidden="true" />
                  <span className={`text-sm font-bold ${c.text}`}>0{i + 1}</span>
                </div>
                <h2 id={`h-${s.id}`} className="m-0 text-[clamp(52px,7vw,100px)] font-extrabold leading-[0.9] tracking-[-0.045em]">
                  {s.name}
                </h2>
                <p className="m-0 text-xl leading-relaxed text-ep-mist">{s.desc}</p>
                {/* Behind-the-scenes photo for this service goes here */}
                <div className="mt-4 flex aspect-[4/3] items-end rounded-ep border border-ep-graphite bg-ep-charcoal p-4 text-xs font-bold uppercase tracking-[0.18em] text-ep-gray">
                  Photo coming soon
                </div>
              </div>
              <div className="grid min-w-0 flex-[999_1_480px] content-start gap-x-10 gap-y-12 sm:grid-cols-2">
                {s.groups.map((g) => (
                  <div key={g.title} className="flex flex-col gap-4">
                    <h3 className="accent-serif m-0 text-ep-white" style={{ fontSize: 28 }}>
                      {g.title}
                    </h3>
                    <ul className="m-0 flex list-none flex-col p-0">
                      {g.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 border-b border-ep-graphite py-3 text-[17px] text-ep-mist">
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-[1px] ${c.fill}`} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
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
            One job or <span className="accent-serif text-deliver-text">all of it.</span>
          </h2>
          <div className="flex max-w-[420px] flex-col gap-4">
            <p className="m-0 text-lg leading-relaxed text-ep-silver">
              Tell us what you need and we&apos;ll put together the plan, the crew and the quote.
            </p>
            <Link href="/contact" className="btn-primary self-start">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
