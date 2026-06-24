import { Flame, Moon, Sun, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { mockUser } from '../data/mockData'
import { formatNumber } from '../lib/format'
import { ProgressBar } from './ui'

export function TopBar() {
  const { level, xp, dark, toggleDark } = useApp()

  return (
    <header className="sticky top-0 z-30 -mx-4 mb-4 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-100/90 to-slate-100/0 backdrop-blur-md dark:from-[#0b0f1a]/95 dark:to-[#0b0f1a]/0" />
      <div className="flex items-center gap-3">
        {/* Avatar + level badge */}
        <div className="relative">
          <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-2xl shadow-lg shadow-brand-500/30">
            {mockUser.avatar}
          </div>
          <span className="absolute -bottom-1.5 -right-1.5 grid size-6 place-items-center rounded-full border-2 border-slate-100 bg-amber-400 text-[11px] font-black text-amber-950 dark:border-[#0b0f1a]">
            {level.level}
          </span>
        </div>

        {/* Level + XP */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <p className="truncate text-sm font-bold text-slate-800 dark:text-white">{level.title}</p>
            <span className="flex items-center gap-1 text-xs font-bold text-amber-500 dark:text-amber-400">
              <Zap className="size-3.5 fill-current" />
              {formatNumber(xp)} XP
            </span>
          </div>
          <div className="mt-1.5">
            <ProgressBar value={level.progress} gradient="from-brand-400 via-fuchsia-400 to-amber-400" height="h-2" />
          </div>
        </div>

        {/* Streak + dark toggle */}
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 rounded-full bg-orange-500/15 px-2 py-1 text-xs font-bold text-orange-500 dark:text-orange-400">
            <Flame className="size-3.5 fill-current" />
            {mockUser.streak}
          </span>
          <button
            onClick={toggleDark}
            aria-label="Basculer le thème"
            className="grid size-9 place-items-center rounded-full bg-slate-200/70 text-slate-700 transition hover:scale-105 dark:bg-white/10 dark:text-slate-200"
          >
            {dark ? <Sun className="size-4.5" /> : <Moon className="size-4.5" />}
          </button>
        </div>
      </div>
    </header>
  )
}
