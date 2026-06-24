import { Award, Calendar, Flame, MapPin, Moon, RotateCcw, Sun, Trophy, Wallet, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { achievements, mockUser } from '../data/mockData'
import { formatEuro, formatNumber, rarityLabel, rarityStyles } from '../lib/format'
import { CircularProgress } from '../components/CircularProgress'
import { Icon } from '../components/Icon'
import { Card, ProgressBar, SectionTitle } from '../components/ui'
import { cx } from '../lib/cx'

export function Profile() {
  const { level, xp, dark, toggleDark, completedChallenges, completedLessons, unlockedSkills, resetProgress } = useApp()

  const unlocked = achievements.filter((a) => a.unlocked).length

  const stats = [
    { icon: Trophy, label: 'Succès', value: `${unlocked}/${achievements.length}`, color: 'text-amber-500' },
    { icon: Flame, label: 'Série', value: `${mockUser.streak} j`, color: 'text-orange-500' },
    { icon: Award, label: 'Défis', value: completedChallenges.length, color: 'text-fuchsia-500' },
    { icon: Wallet, label: 'Compétences', value: unlockedSkills.length, color: 'text-emerald-500' },
  ]

  const joined = new Date(mockUser.joinedAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })

  return (
    <div className="space-y-5">
      {/* Identity card */}
      <Card className="animate-rise relative overflow-hidden !rounded-[28px] !border-0 bg-gradient-to-br from-slate-800 to-slate-900 text-white">
        <div className="absolute -right-10 -top-10 size-40 rounded-full bg-brand-500/30 blur-2xl" />
        <div className="absolute -bottom-12 -left-10 size-40 rounded-full bg-fuchsia-500/20 blur-2xl" />
        <div className="relative flex items-center gap-4">
          <CircularProgress value={level.progress} size={92} stroke={7}>
            <div className="grid size-[68px] place-items-center rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500 text-3xl shadow-inner">
              {mockUser.avatar}
            </div>
          </CircularProgress>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-xl font-black">{mockUser.name}</h1>
            <p className="text-sm text-white/60">{mockUser.handle}</p>
            <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-2.5 py-1 text-xs font-bold text-amber-300">
              <Zap className="size-3.5 fill-current" />
              Niv. {level.level} · {level.title}
            </div>
          </div>
        </div>

        <div className="relative mt-4 flex items-center gap-2 text-xs text-white/70">
          <Zap className="size-3.5 text-amber-300" />
          <span className="font-bold text-white">{formatNumber(xp)} XP</span>
          {!level.isMax && <span>· {level.xpToNext} XP avant le niveau {level.level + 1}</span>}
        </div>
        <div className="relative mt-2">
          <ProgressBar value={level.progress} gradient="from-brand-400 via-fuchsia-400 to-amber-400" />
        </div>

        <div className="relative mt-4 flex items-center gap-4 text-xs text-white/60">
          <span className="flex items-center gap-1">
            <MapPin className="size-3.5" /> {mockUser.city}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="size-3.5" /> Membre depuis {joined}
          </span>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map((s) => {
          const StatIcon = s.icon
          return (
            <Card key={s.label} className="flex flex-col items-center gap-1 !p-3 text-center">
              <StatIcon className={cx('size-5', s.color)} />
              <span className="text-base font-black text-slate-800 dark:text-white">{s.value}</span>
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">{s.label}</span>
            </Card>
          )
        })}
      </div>

      {/* Achievements */}
      <section>
        <SectionTitle
          action={
            <span className="text-xs font-semibold text-slate-400">
              {unlocked}/{achievements.length}
            </span>
          }
        >
          Succès
        </SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((a) => {
            const r = rarityStyles[a.rarity]
            return (
              <Card
                key={a.id}
                className={cx(
                  'relative overflow-hidden ring-1 transition',
                  a.unlocked ? cx(r.ring, 'shadow-lg', r.glow) : 'opacity-80 ring-transparent',
                )}
              >
                {a.unlocked && (
                  <div className="pointer-events-none absolute -right-6 -top-6 size-16 rounded-full bg-current opacity-10" />
                )}
                <div className="flex items-start gap-2.5">
                  <div
                    className={cx(
                      'grid size-11 shrink-0 place-items-center rounded-2xl',
                      a.unlocked
                        ? cx('bg-current/15', r.text)
                        : 'bg-slate-200 text-slate-400 dark:bg-white/10 dark:text-slate-500',
                    )}
                  >
                    <Icon name={a.icon} className="size-5.5" />
                  </div>
                  <span className={cx('rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wide', r.chip)}>
                    {rarityLabel[a.rarity]}
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold text-slate-800 dark:text-white">{a.title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">{a.description}</p>

                {a.unlocked ? (
                  <p className={cx('mt-2 flex items-center gap-1 text-[11px] font-bold', r.text)}>
                    <Zap className="size-3 fill-current" /> +{a.xp} XP obtenus
                  </p>
                ) : (
                  <div className="mt-2">
                    <ProgressBar value={a.progress ?? 0} height="h-1.5" shimmer={false} gradient="from-slate-400 to-slate-500" />
                    <p className="mt-1 text-[10px] font-semibold text-slate-400">
                      {Math.round((a.progress ?? 0) * 100)}% · récompense {a.xp} XP
                    </p>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      </section>

      {/* Settings */}
      <section>
        <SectionTitle>Réglages</SectionTitle>
        <Card className="divide-y divide-slate-100 !p-0 dark:divide-white/5">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                {dark ? <Moon className="size-4.5" /> : <Sun className="size-4.5" />}
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">Mode sombre</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Confort visuel de nuit</p>
              </div>
            </div>
            <button
              onClick={toggleDark}
              role="switch"
              aria-checked={dark}
              className={cx(
                'relative h-7 w-12 rounded-full transition-colors',
                dark ? 'bg-brand-500' : 'bg-slate-300',
              )}
            >
              <span
                className={cx(
                  'absolute top-1 size-5 rounded-full bg-white shadow transition-transform',
                  dark ? 'translate-x-6' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          <button onClick={resetProgress} className="flex w-full items-center gap-3 p-4 text-left">
            <span className="grid size-9 place-items-center rounded-xl bg-rose-500/10 text-rose-500">
              <RotateCcw className="size-4.5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white">Réinitialiser la progression</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Repartir des données de démonstration</p>
            </div>
          </button>
        </Card>
      </section>

      <p className="pb-2 text-center text-[11px] text-slate-400">
        Premier Salaire · démo · {completedLessons.length} leçons suivies · revenu {formatEuro(mockUser.monthlyIncome)}/mois
      </p>
    </div>
  )
}
