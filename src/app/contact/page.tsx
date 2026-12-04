import type { Metadata } from 'next'
import ProjectInquiryForm from '@/components/home/ProjectInquiryForm'

export const metadata: Metadata = {
  title: 'Start a project | Effective Pixel',
  description: 'Tell us what you are making. We will come back with questions, a plan and a quote.',
}

const EMAIL = 'al@effectivepixelproductions.com'

const STEPS = [
  { color: 'bg-consult', title: 'We reply', text: 'Usually within one business day, with any questions we have.' },
  { color: 'bg-produce', title: 'We talk it through', text: 'Products, shot list, timeline, where the images will live and budget.' },
  { color: 'bg-deliver', title: 'You get a plan', text: 'A clear scope, crew and quote, so there are no surprises on shoot day.' },
]

const wrap = 'mx-auto max-w-[1280px] px-5 md:px-[72px]'

export default function Contact() {
  return (
    <section className={`${wrap} flex flex-col gap-16 pb-[clamp(96px,12vw,160px)] pt-[clamp(140px,14vw,220px)]`}>
      <div className="flex flex-col gap-7">
        <div className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-ep-silver">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-deliver" aria-hidden="true" />
          Start a project
        </div>
        <h1 className="m-0 text-[clamp(56px,10vw,160px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          Let&apos;s make
          <br />
          <span className="accent-serif text-consult-text">something.</span>
        </h1>
      </div>

      <div className="flex flex-wrap gap-x-16 gap-y-14">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-10 md:max-w-[420px]">
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="text-[clamp(18px,1.7vw,24px)] font-extrabold tracking-[-0.02em] text-ep-white underline decoration-deliver decoration-[3px] underline-offset-8 [overflow-wrap:anywhere]"
            >
              {EMAIL}
            </a>
            <p className="m-0 text-[17px] text-ep-silver">Studio in Lincoln, Rhode Island</p>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="accent-serif m-0 text-ep-white" style={{ fontSize: 28 }}>
              What happens next
            </h2>
            <ol className="m-0 flex list-none flex-col gap-6 p-0">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className={`mt-1.5 h-3 w-3 shrink-0 rounded-[3px] ${s.color}`} aria-hidden="true" />
                  <div>
                    <div className="text-lg font-extrabold">
                      {i + 1}. {s.title}
                    </div>
                    <p className="m-0 mt-1 text-[16px] leading-relaxed text-ep-silver">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ProjectInquiryForm />
      </div>
    </section>
  )
}
