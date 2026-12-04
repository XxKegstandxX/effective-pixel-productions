/**
 * The Effective Pixel mark: four squares for Consult, Produce, Manage and
 * Deliver, with the last one stepping out of the grid ("delivered").
 * Construction (from the brand system): 212-unit box, 78-unit squares,
 * radius 10, gap 12, fourth square offset +12 on both axes.
 */
type MarkProps = {
  size?: number
  /** 'color' (default), 'white' for photos, 'ink' for one-color print */
  variant?: 'color' | 'white' | 'ink'
  className?: string
  title?: string
}

const FILLS = {
  color: ['#D3207F', '#8E2DE2', '#6A4BF0', '#2DB0F5'],
  white: ['#FFFFFF', '#FFFFFF', '#FFFFFF', '#FFFFFF'],
  ink: ['#0E0B14', '#0E0B14', '#0E0B14', '#0E0B14'],
}

export default function Mark({ size = 32, variant = 'color', className, title }: MarkProps) {
  const [a, b, c, d] = FILLS[variant]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 212 212"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect x="16" y="16" width="78" height="78" rx="10" fill={a} />
      <rect x="106" y="16" width="78" height="78" rx="10" fill={b} />
      <rect x="16" y="106" width="78" height="78" rx="10" fill={c} />
      <rect x="118" y="118" width="78" height="78" rx="10" fill={d} />
    </svg>
  )
}
