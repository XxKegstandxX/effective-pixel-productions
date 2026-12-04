import Link from 'next/link'
import Mark from '@/components/Mark'

const EMAIL = 'al@effectivepixelproductions.com'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ep-graphite">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 pb-10 pt-16 md:grid-cols-12 md:px-[72px]">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-3 text-ep-white">
            <Mark size={26} />
            <span className="text-lg font-extrabold tracking-[-0.02em]">Effective Pixel</span>
          </Link>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ep-silver">
            Creative agency. We consult, produce, manage and deliver.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="mb-5 text-[13px] font-bold uppercase tracking-[0.2em] text-ep-gray">Navigate</p>
          <ul className="flex flex-col gap-3 text-[15px]">
            <li><Link href="/work" className="text-ep-silver transition-colors hover:text-ep-white">Work</Link></li>
            <li><Link href="/services" className="text-ep-silver transition-colors hover:text-ep-white">Services</Link></li>
            <li><Link href="/team" className="text-ep-silver transition-colors hover:text-ep-white">Team</Link></li>
            <li><Link href="/contact" className="text-ep-silver transition-colors hover:text-ep-white">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="mb-5 text-[13px] font-bold uppercase tracking-[0.2em] text-ep-gray">Get in touch</p>
          <a
            href={`mailto:${EMAIL}`}
            className="[overflow-wrap:anywhere] text-[15px] font-bold text-ep-white underline decoration-deliver decoration-2 underline-offset-4 transition-colors hover:text-ep-accent-light"
          >
            {EMAIL}
          </a>
        </div>
      </div>

      {/* Oversized faded wordmark */}
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1280px] select-none whitespace-nowrap px-5 text-[clamp(64px,14.5vw,216px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-ep-charcoal md:px-[72px]"
      >
        Effective Pixel
      </div>

      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-3 px-5 py-8 text-[13px] text-ep-gray md:flex-row md:px-[72px]">
        <p>© {new Date().getFullYear()} Effective Pixel LLC</p>
        <p>Lincoln, Rhode Island</p>
      </div>
    </footer>
  )
}
