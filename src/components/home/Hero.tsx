import Image from 'next/image'
import Link from 'next/link'

/**
 * Full-screen opener. HERO_IMAGE shows now; set HERO_VIDEO to a file in /public
 * (e.g. '/video/reel.mp4') once the showreel is ready and it plays over the image.
 */
const HERO_IMAGE = '/images/work/voltron-space.jpg'
const HERO_VIDEO: string | null = null
const HERO_POSTER: string | undefined = HERO_IMAGE

const PIXELS = [
  { left: '78%', top: '18%', size: 14, color: 'bg-deliver', opacity: 0.9, duration: '6s', delay: '0s' },
  { left: '86%', top: '30%', size: 9, color: 'bg-manage', opacity: 0.8, duration: '7s', delay: '1s' },
  { left: '71%', top: '40%', size: 6, color: 'bg-deliver', opacity: 0.7, duration: '5s', delay: '2s' },
  { left: '91%', top: '12%', size: 6, color: 'bg-produce', opacity: 0.7, duration: '8s', delay: '0.5s' },
  { left: '64%', top: '22%', size: 10, color: 'bg-consult', opacity: 0.6, duration: '9s', delay: '1.5s' },
  { left: '83%', top: '48%', size: 5, color: 'bg-deliver', opacity: 0.6, duration: '6s', delay: '3s' },
]

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0 bg-ep-charcoal" />
      <Image src={HERO_IMAGE} alt="" fill priority sizes="100vw" className="object-cover object-[50%_35%] opacity-80" />
      {HERO_VIDEO && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      )}
      {/* Darken top for the header and fade into the page at the bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,11,20,0.6) 0%, rgba(14,11,20,0.1) 28%, rgba(14,11,20,0.45) 58%, #0E0B14 100%)',
        }}
      />
      {PIXELS.map((p, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`absolute animate-float rounded-[2px] ${p.color}`}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-end gap-10 px-5 pb-[72px] pt-40 md:px-[72px]">
        <h1 className="m-0 text-[clamp(56px,9.6vw,148px)] font-extrabold leading-[0.9] tracking-[-0.045em]">
          From first idea
          <br />
          <span className="accent-serif text-consult-text">to</span> final files.
        </h1>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p className="m-0 max-w-[520px] text-[19px] leading-relaxed text-ep-mist">
            A photo and video creative agency in Lincoln, RI. We consult, produce, manage and deliver, with our own
            studio, crew and post-production under one roof.
          </p>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Link href="/contact" className="btn-primary">
              Start a project
            </Link>
            <a
              href="#work"
              className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.2em] text-ep-silver transition-colors hover:text-ep-white"
            >
              <span className="grid grid-cols-2 gap-1" aria-hidden="true">
                <span className="h-2.5 w-2.5 animate-blink rounded-[2px] bg-consult" />
                <span className="h-2.5 w-2.5 animate-blink rounded-[2px] bg-produce [animation-delay:0.6s]" />
                <span className="h-2.5 w-2.5 animate-blink rounded-[2px] bg-manage [animation-delay:1.8s]" />
                <span className="h-2.5 w-2.5 translate-x-0.5 translate-y-0.5 animate-blink rounded-[2px] bg-deliver [animation-delay:1.2s]" />
              </span>
              See the work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
