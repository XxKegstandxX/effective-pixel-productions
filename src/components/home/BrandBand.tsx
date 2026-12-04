import Image from 'next/image'
import brandData from '../../../content/home/brands.json'

const SQUARES = ['bg-consult', 'bg-produce', 'bg-manage', 'bg-deliver']

function Run({ hidden = false }: { hidden?: boolean }) {
  return (
    <span className="inline-flex items-center" aria-hidden={hidden || undefined}>
      {brandData.clients.map((c, i) => (
        <span key={c.logo} className="inline-flex items-center gap-16 pr-16">
          <Image
            src={`/images/clients-mono/${c.logo}`}
            alt={hidden ? '' : c.name}
            width={c.width}
            height={c.height}
            className="block max-w-none"
            style={{ width: c.width, height: c.height }}
          />
          <span className={`h-3 w-3 rounded-[2px] ${SQUARES[i % 4]}`} aria-hidden="true" />
        </span>
      ))}
    </span>
  )
}

/** Endless scrolling strip of client logos (one soft gray, sized for equal visual weight). */
export default function BrandBand() {
  return (
    <section aria-label="Brands we've shot for" className="overflow-hidden whitespace-nowrap border-y border-ep-graphite py-10">
      <div className="inline-flex animate-marquee items-center">
        <Run />
        <Run hidden />
      </div>
    </section>
  )
}
