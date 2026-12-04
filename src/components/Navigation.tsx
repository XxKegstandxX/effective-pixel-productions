'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Mark from '@/components/Mark'

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/#studio', label: 'Studio' },
  { href: '/team', label: 'Team' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  // Transparent over the hero, solid once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation.
  useEffect(() => setIsOpen(false), [pathname])

  const isActive = (href: string) => !href.includes('#') && pathname.startsWith(href)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled || isOpen ? 'bg-ep-black/90 backdrop-blur-md border-b border-ep-graphite' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-5 md:px-[72px] md:py-6">
        <Link href="/" className="flex items-center gap-3 text-ep-white" aria-label="Effective Pixel home">
          <Mark size={30} />
          <span className="text-[19px] font-extrabold tracking-[-0.02em]">Effective Pixel</span>
        </Link>

        <div className="hidden items-center gap-[30px] text-[15px] font-bold md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`transition-colors hover:text-ep-accent-light ${isActive(l.href) ? 'text-ep-accent-light' : 'text-ep-white'}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex h-11 items-center gap-2.5 rounded-ep border border-ep-line-strong px-[18px] text-ep-white transition-colors hover:border-ep-accent"
          >
            Start a project
            <span className="h-2 w-2 rounded-[2px] bg-deliver" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          <span className={`h-[2px] w-6 bg-ep-white transition-all duration-300 ${isOpen ? 'translate-y-[1px] rotate-45' : '-translate-y-1'}`} />
          <span className={`h-[2px] w-6 bg-ep-white transition-all duration-300 ${isOpen ? '-rotate-45' : 'translate-y-1'}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[76px] bg-ep-black transition-opacity duration-300 md:hidden ${
          isOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col gap-6 px-5 pt-10">
          {LINKS.map((l, i) => (
            <Link key={l.href} href={l.href} className="flex items-center gap-4 text-4xl font-extrabold tracking-[-0.03em] text-ep-white">
              <span className={`h-3 w-3 rounded-[3px] ${['bg-consult', 'bg-produce', 'bg-manage', 'bg-deliver'][i]}`} aria-hidden="true" />
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary mt-6 self-start">
            Start a project
          </Link>
        </div>
      </div>
    </header>
  )
}
