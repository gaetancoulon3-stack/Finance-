import { Check, Clock, Gift, Sparkles, Swords, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { challenges } from '../data/mockData'
import { Icon } from '../components/Icon'
import { Card, Chip, ProgressBar } from '../components/ui'
import { cx } from '../lib/cx'

const DIFF_STYLES: Record<string, string> = {
  facile: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-400',
  moyen: 'bg-amber-500/15 text-amber-500 dark:text-amber-400',
  difficile: 'bg-rose-500/15 text-rose-500 dark:text-rose-400',
}

export function Challenges() {
  const { completedChallenges, completeChallenge } = useApp()
  const done = completedChallenges.length
  const total = challenges.length
  const earnedXp = challenges
    .filter((c) => completedChallenges.includes(c.id))
    .reduce((s, c) => s + c.xp, 0)

  return (
    <div className="space-y-5">
      {/* Header summary */}
      <Card className="animate-rise relative overflow-hidden !rounded-[28px] !border-0 bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white">
        <div className="absolute -right-8 -top-8 size-32 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-center gap-4">
          <div className="grid size-14 place-items-center rounded-2xl bg-white/15">
            <Swords className="size-7" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-white/80">Défis du jour</p>
            <p className="text-2xl font-black">
              {done}/{total} <span className="text-base font-semibold text-white/80">complétés</span>
            </p>
          </div>
          <div className="text-right">
            <p className="flex items-center gap-1 text-xl font-black">
              <Zap className="size-5 fill-current" />
              {earnedXp}
            </p>
            <p className="text-xs text-white/75">XP gagnés</p>
          </div>
        </div>
        <div className="relative mt-4">
          <ProgressBar value={total ? done / total : 0} gradient="from-amber-300 to-amber-400" />
        </div>
      </Card>

      {/* Challenge list */}
      <div className="space-y-3">
        {challenges.map((c) => {
          const isDone = completedChallenges.includes(c.id)
          return (
            <Card
              key={c.id}
              className={cx('transition-opacity', isDone && 'opacity-70')}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cx(
                    'grid size-12 shrink-0 place-items-center rounded-2xl text-white transition',
                    isDone
                      ? 'bg-gradient-to-br from-emerald-500 to-teal-500'
                      : 'bg-gradient-to-br from-brand-500 to-fuchsia-500',
                  )}
                >
                  {isDone ? <Check className="size-6" /> : <Icon name={c.icon} className="size-6" />}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="font-bold text-slate-800 dark:text-white">{c.title}</p>
                    <Chip className={DIFF_STYLES[c.difficulty]}>{c.difficulty}</Chip>
                  </div>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{c.description}</p>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1 text-amber-500 dark:text-amber-400">
                      <Zap className="size-3.5 fill-current" /> +{c.xp} XP
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" /> {c.duration}
                    </span>
                    {c.reward && (
                      <span className="flex items-center gap-1 text-fuchsia-500 dark:text-fuchsia-400">
                        <Gift className="size-3.5" /> {c.reward}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                disabled={isDone}
                onClick={() => completeChallenge(c.id, c.xp, c.title)}
                className={cx(
                  'mt-3 w-full rounded-xl py-2.5 text-sm font-bold transition active:scale-[0.98]',
                  isDone
                    ? 'cursor-default bg-emerald-500/15 text-emerald-500'
                    : 'bg-gradient-to-r from-brand-500 to-fuchsia-500 text-white shadow-lg shadow-brand-500/25',
                )}
              >
                {isDone ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="size-4" /> Défi relevé
                  </span>
                ) : (
                  'Marquer comme fait'
                )}
              </button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
