'use client'

import Image from 'next/image'
import { useState } from 'react'

type Member = { id: string; name: string; role: string; bio: string; photo: string | null }

/** First sentence of a bio, used as the teaser before "Read full bio". */
function teaser(bio: string) {
  const flat = bio.replace(/\s+/g, ' ').trim()
  const m = flat.match(/^(.{60,220}?[.!?])(\s|$)/)
  if (m) return m[1]
  if (flat.length <= 220) return flat
  return flat.slice(0, 200).replace(/\s+\S*$/, '') + '…'
}

export default function MemberCard({ m, roleColor, dotColor }: { m: Member; roleColor: string; dotColor: string }) {
  const [open, setOpen] = useState(false)
  const short = teaser(m.bio)
  const hasMore = m.bio.length > short.length + 5

  return (
    <article className="flex flex-col gap-3.5">
      {m.photo ? (
        <div className="relative aspect-[3/4] overflow-hidden rounded-ep">
          <Image
            src={`/images/headshots/${m.photo}`}
            alt={`Portrait of ${m.name}`}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div className="flex aspect-[3/4] items-end rounded-ep border border-ep-graphite bg-ep-charcoal p-4 text-xs font-bold uppercase tracking-[0.18em] text-ep-gray">
          Photo coming soon
        </div>
      )}
      <div className="flex flex-col gap-1">
        <h3 className="m-0 text-[22px] font-extrabold tracking-[-0.02em]">{m.name}</h3>
        <div className={`accent-serif ${roleColor}`} style={{ fontSize: 19 }}>
          {m.role}
        </div>
      </div>
      {m.bio ? (
        <>
          <p className="m-0 whitespace-pre-line text-[15px] leading-relaxed text-ep-silver" id={`bio-${m.id}`}>
            {open ? m.bio : short}
          </p>
          {hasMore && (
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls={`bio-${m.id}`}
              className="inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-bold text-ep-accent-light hover:text-ep-white"
            >
              <span className={`h-2 w-2 rounded-[2px] ${dotColor}`} aria-hidden="true" />
              {open ? 'Show less' : 'Read full bio'}
            </button>
          )}
        </>
      ) : (
        <p className="m-0 text-[15px] italic text-ep-gray">Bio coming soon.</p>
      )}
    </article>
  )
}
