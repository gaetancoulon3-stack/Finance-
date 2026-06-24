import { Sparkles, Star, TrendingUp, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'

const ICONS = {
  xp: Zap,
  level: Star,
  skill: TrendingUp,
  info: Sparkles,
} as const

const ACCENT = {
  xp: 'from-brand-500 to-fuchsia-500',
  level: 'from-amber-400 to-orange-500',
  skill: 'from-emerald-500 to-teal-500',
  info: 'from-slate-500 to-slate-600',
} as const

export function ToastHost() {
  const { toasts } = useApp()
  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => {
        const ToastIcon = ICONS[t.kind]
        return (
          <div
            key={t.id}
            className="animate-pop pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-white/15 bg-slate-900/90 px-4 py-3 text-white shadow-xl backdrop-blur-md"
          >
            <div className={`grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${ACCENT[t.kind]}`}>
              <ToastIcon className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{t.title}</p>
              {t.subtitle && <p className="truncate text-xs text-slate-300">{t.subtitle}</p>}
            </div>
          </div>
        )
      })}
    </div>
  )
}
