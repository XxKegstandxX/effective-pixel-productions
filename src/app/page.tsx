import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/home/Hero'
import BrandBand from '@/components/home/BrandBand'
import Services from '@/components/home/Services'
import SectionLabel from '@/components/home/SectionLabel'
import ProjectInquiryForm from '@/components/home/ProjectInquiryForm'
import ProjectCard, { type Project } from '@/components/work/ProjectCard'
import workData from '../../content/work/projects.json'

const EMAIL = 'al@effectivepixelproductions.com'

// The five people shown on the homepage; everyone else lives on /team.
const CREW = [
  { name: 'Al Iannucci', role: 'Owner / Creative Director', photo: '/images/headshots/al-iannucci.jpg' },
  { name: 'Biannette Pichardo', role: 'Producer', photo: '/images/headshots/biannette-pichardo.jpg' },
  { name: 'Diego Correal', role: 'Photographer', photo: '/images/headshots/diego-correal.jpg' },
  { name: 'Jamie Howarth', role: 'Set Designer', photo: '/images/headshots/jamie-howarth.jpg' },
  { name: 'John Tavares', role: 'Photographer', photo: null },
]
const CREW_OFFSETS = ['md:mt-0', 'md:mt-12', 'md:mt-4', 'md:mt-16', 'md:mt-6']

const wrap = 'mx-auto max-w-[1280px] px-5 md:px-[72px]'
const h2 = 'm-0 text-[clamp(44px,6vw,88px)] font-extrabold leading-[0.95] tracking-[-0.04em]'

export default function Home() {
  const projects = (workData.projects as Project[]).slice(0, 6)

  return (
    <>
      <Hero />
      <BrandBand />

      {/* Statement */}
      <section className={`${wrap} flex flex-col items-center gap-7 py-[clamp(96px,12vw,180px)] text-center`}>
        <p className="m-0 max-w-[1000px] text-balance text-[clamp(40px,6vw,88px)] font-extrabold leading-none tracking-[-0.035em]">
          We build <span className="accent-serif text-produce-text">worlds</span> around your products.
        </p>
        <p className="m-0 max-w-[560px] text-[19px] leading-relaxed text-ep-silver">
          Concept, sets, lights, crew, retouching. One team, one studio and one point of contact, from the first call to
          the final file.
        </p>
      </section>

      <Services />

      {/* Selected work */}
      <section id="work" className={`${wrap} flex scroll-mt-24 flex-col gap-12 pb-[clamp(96px,12vw,160px)]`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-5">
            <SectionLabel num="02" label="Selected work" color="bg-produce" />
            <h2 className={h2}>
              Recent <span className="accent-serif text-manage-text">projects</span>
            </h2>
          </div>
          <Link href="/work" className="text-base font-bold text-ep-accent-light hover:text-ep-white">
            View all work →
          </Link>
        </div>
        <div className="flex flex-wrap items-start gap-x-8 gap-y-14">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </section>

      {/* Studio */}
      <section id="studio" className="scroll-mt-24 pb-[clamp(96px,12vw,160px)]">
        <div className={`${wrap} mb-8`}>
          <SectionLabel num="03" label="The studio" color="bg-manage" />
        </div>
        {/* Wide studio photo goes here */}
        <div className="flex aspect-[21/9] min-h-[280px] w-full items-end border-y border-ep-graphite bg-ep-charcoal px-5 py-6 text-xs font-bold uppercase tracking-[0.18em] text-ep-gray md:px-[72px]">
          Studio photo coming soon
        </div>
        <div className={`${wrap} flex justify-end`}>
          <div className="relative -mt-20 flex max-w-[520px] flex-col gap-4 rounded-ep-lg border border-ep-graphite bg-ep-black p-8 md:-mt-36 md:p-10">
            <h2 className="m-0 text-[clamp(36px,4vw,56px)] font-extrabold leading-none tracking-[-0.035em]">
              Our own <span className="accent-serif text-manage-text">stage</span> in Lincoln, RI.
            </h2>
            <p className="m-0 text-lg leading-relaxed text-ep-silver">
              Sets get built, lit and shot in one place, without renting a stage or waiting on someone else&apos;s
              calendar.
            </p>
            <Link href="/contact" className="text-base font-bold text-ep-accent-light hover:text-ep-white">
              Book a studio visit →
            </Link>
          </div>
        </div>
      </section>

      {/* Crew */}
      <section id="team" className={`${wrap} flex flex-col gap-12 pb-[clamp(96px,12vw,160px)]`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-5">
            <SectionLabel num="04" label="The crew" color="bg-deliver" />
            <h2 className={`${h2} max-w-[820px]`}>
              The people <span className="accent-serif text-deliver-text">behind</span> the shots.
            </h2>
          </div>
          <Link href="/team" className="text-base font-bold text-ep-accent-light hover:text-ep-white">
            Meet the whole team →
          </Link>
        </div>
        <ul className="m-0 grid list-none grid-cols-2 items-start gap-6 p-0 sm:grid-cols-3 lg:grid-cols-5">
          {CREW.map((m, i) => (
            <li key={m.name} className={`flex flex-col gap-3 ${CREW_OFFSETS[i]}`}>
              {m.photo ? (
                <div className="relative aspect-[3/4] overflow-hidden rounded-ep">
                  <Image src={m.photo} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover object-top" />
                </div>
              ) : (
                <div className="flex aspect-[3/4] items-end rounded-ep border border-ep-graphite bg-ep-charcoal p-4 text-xs font-bold uppercase tracking-[0.18em] text-ep-gray">
                  Photo coming soon
                </div>
              )}
              <div>
                <div className="text-[17px] font-extrabold">{m.name}</div>
                <div className="accent-serif text-ep-silver" style={{ fontSize: 18 }}>
                  {m.role}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 border-t border-ep-graphite pb-[clamp(72px,8vw,120px)] pt-[clamp(96px,12vw,160px)]">
        <div className={`${wrap} flex flex-col gap-14`}>
          <h2 className="m-0 text-[clamp(56px,10vw,160px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
            Let&apos;s make
            <br />
            <span className="accent-serif text-consult-text">something.</span>
          </h2>
          <div className="flex flex-wrap gap-14">
            <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5">
              <a
                href={`mailto:${EMAIL}`}
                className="text-[clamp(18px,1.7vw,24px)] font-extrabold tracking-[-0.02em] text-ep-white underline decoration-deliver decoration-[3px] underline-offset-8 [overflow-wrap:anywhere]"
              >
                {EMAIL}
              </a>
              <p className="m-0 mt-2 max-w-[380px] text-[17px] leading-relaxed text-ep-silver">
                Tell us the products, the timeline and where the images will live. We&apos;ll come back with questions,
                a plan and a quote.
              </p>
            </div>
            <ProjectInquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}
