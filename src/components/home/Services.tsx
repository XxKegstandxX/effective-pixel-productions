'use client'

import { useState } from 'react'
import serviceData from '../../../content/home/services.json'
import SectionLabel from '@/components/home/SectionLabel'

// Tailwind needs full class names, so map each service to its brand colors here.
const COLORS: Record<string, { fill: string; text: string }> = {
  consult: { fill: 'bg-consult', text: 'text-consult-text' },
  produce: { fill: 'bg-produce', text: 'text-produce-text' },
  manage: { fill: 'bg-manage', text: 'text-manage-text' },
  deliver: { fill: 'bg-deliver', text: 'text-deliver-text' },
}

export default function Services() {
  const [open, setOpen] = useState(0)

  return (
    <section id="services" className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 pb-[clamp(96px,12vw,160px)] md:px-[72px]">
      <SectionLabel num="01" label="What we do" color="bg-consult" />
      <div className="border-t border-ep-graphite">
        {serviceData.services.map((s, i) => {
          const isOpen = open === i
          const c = COLORS[s.id]
          return (
            <div key={s.id} className="border-b border-ep-graphite">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`service-${s.id}`}
                className="group flex w-full flex-wrap items-center gap-x-8 gap-y-3 py-7 text-left"
              >
                <span className={`w-11 text-sm font-bold ${c.text}`}>0{i + 1}</span>
                <span
                  className={`flex-1 text-[clamp(44px,7vw,104px)] font-extrabold leading-[0.95] tracking-[-0.04em] transition-colors duration-300 group-hover:text-ep-white ${
                    isOpen ? 'text-ep-white' : 'text-ep-gray'
                  }`}
                >
                  {s.name}
                </span>
                <span
                  aria-hidden="true"
                  className={`transition-all duration-500 ${c.fill} ${isOpen ? 'h-[72px] w-[72px] rounded-ep' : 'h-5 w-5 rounded-[4px]'}`}
                />
              </button>
              <div
                id={`service-${s.id}`}
                hidden={!isOpen}
                className={`${isOpen ? 'grid' : 'hidden'} gap-x-12 gap-y-8 pb-10 md:grid-cols-2 md:pl-[76px]`}
              >
                <div className="flex flex-col gap-4">
                  <p className="m-0 text-[22px] leading-normal">{s.desc}</p>
                  <p className="accent-serif m-0 text-[22px] leading-normal text-ep-silver" style={{ fontSize: 22 }}>
                    {s.items}
                  </p>
                </div>
                {/* Behind-the-scenes image for this service goes here */}
                <div className="flex aspect-video items-end rounded-ep border border-ep-graphite bg-ep-charcoal p-4 text-xs font-bold uppercase tracking-[0.18em] text-ep-gray">
                  Photo coming soon
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
