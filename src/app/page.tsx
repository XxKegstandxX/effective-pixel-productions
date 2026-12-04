import Hero from '@/components/home/Hero'
import BrandBand from '@/components/home/BrandBand'
import Services from '@/components/home/Services'

export default function Home() {
  return (
    <>
      <Hero />
      <BrandBand />

      {/* Statement */}
      <section className="mx-auto flex max-w-[1280px] flex-col items-center gap-7 px-5 py-[clamp(96px,12vw,180px)] text-center md:px-[72px]">
        <p className="m-0 max-w-[1000px] text-balance text-[clamp(40px,6vw,88px)] font-extrabold leading-none tracking-[-0.035em]">
          We build <span className="accent-serif text-produce-text">worlds</span> around your products.
        </p>
        <p className="m-0 max-w-[560px] text-[19px] leading-relaxed text-ep-silver">
          Concept, sets, lights, crew, retouching. One team, one studio and one point of contact, from the first call to
          the final file.
        </p>
      </section>

      <Services />

      {/* Work, studio, crew and contact sections land in the next update */}
    </>
  )
}
