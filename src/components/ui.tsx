import type { ReactNode } from 'react'
import { cx } from '../lib/cx'

// ------------------------------------------------------------------
// Card surface
// ------------------------------------------------------------------
export function Card({
  children,
  className,
  glow,
}: {
  children: ReactNode
  className?: string
  glow?: boolean
}) {
  return (
    <div
      className={cx(
        'rounded-3xl border border-slate-200/70 bg-white/80 p-4 shadow-sm',
        'dark:border-white/10 dark:bg-white/5',
        glow && 'shadow-brand-500/10 dark:shadow-brand-500/20',
        className,
      )}
    >
      {children}
    </div>
  )
}

// ------------------------------------------------------------------
// Linear progress bar with optional shimmer
// ------------------------------------------------------------------
export function ProgressBar({
  value,
  gradient = 'from-brand-500 to-fuchsia-500',
  height = 'h-2.5',
  shimmer = true,
}: {
  value: number // 0..1
  gradient?: string
  height?: string
  shimmer?: boolean
}) {
  const pct = Math.max(0, Math.min(1, value)) * 100
  return (
    <div className={cx('w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10', height)}>
      <div
        className={cx('relative h-full rounded-full bg-gradient-to-r transition-[width] duration-700 ease-out', gradient)}
        style={{ width: `${pct}%` }}
      >
        {shimmer && pct > 0 && <span className="shimmer absolute inset-0 rounded-full" />}
      </div>
    </div>
  )
}

// ------------------------------------------------------------------
// Small label chip
// ------------------------------------------------------------------
export function Chip({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
        'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300',
        className,
      )}
    >
      {children}
    </span>
  )
}

// ------------------------------------------------------------------
// Section heading
// ------------------------------------------------------------------
export function SectionTitle({
  children,
  action,
}: {
  children: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-base font-bold tracking-tight text-slate-800 dark:text-white">{children}</h2>
      {action}
    </div>
  )
}

// ------------------------------------------------------------------
// Minimal SVG sparkline
// ------------------------------------------------------------------
export function Sparkline({
  data,
  className,
  stroke = '#34d399',
}: {
  data: number[]
  className?: string
  stroke?: string
}) {
  if (data.length < 2) return null
  const w = 100
  const h = 32
  const min = Math.min(...data)
  const max = Math.max(...data)
  const span = max - min || 1
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((d - min) / span) * h
    return [x, y] as const
  })
  const line = pts.map(([x, y]) => `${x},${y}`).join(' ')
  const area = `0,${h} ${line} ${w},${h}`
  const id = 'sl-' + stroke.replace('#', '')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.35" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${id})`} />
      <polyline
        points={line}
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
