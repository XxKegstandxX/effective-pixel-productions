/** Small numbered eyebrow above a section: ■ 01 —— What we do */
export default function SectionLabel({ num, label, color }: { num: string; label: string; color: string }) {
  return (
    <div className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-ep-silver">
      <span className={`h-2.5 w-2.5 rounded-[2px] ${color}`} aria-hidden="true" />
      <span>{num}</span>
      <span className="h-px w-10 bg-ep-graphite" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
