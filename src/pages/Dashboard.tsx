import { ArrowDownRight, ArrowUpRight, ChevronRight, Sparkles, Target, TrendingUp, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { accountSummary, budgetCategories, challenges, transactions } from '../data/mockData'
import { formatEuro } from '../lib/format'
import { useCountUp } from '../lib/useCountUp'
import type { TabId } from '../lib/nav'
import { CircularProgress } from '../components/CircularProgress'
import { Icon } from '../components/Icon'
import { Card, Chip, ProgressBar, SectionTitle, Sparkline } from '../components/ui'
import { cx } from '../lib/cx'

export function Dashboard({ onNavigate }: { onNavigate: (t: TabId) => void }) {
  const { level, completedChallenges, completeChallenge } = useApp()
  const balance = useCountUp(accountSummary.balance)
  const savingsPct = accountSummary.savings / accountSummary.savingsGoal

  const quest = challenges.find((c) => !completedChallenges.includes(c.id)) ?? challenges[0]
  const questDone = completedChallenges.includes(quest.id)

  return (
    <div className="space-y-5">
      {/* Hero balance card */}
      <Card className="animate-rise relative overflow-hidden !rounded-[28px] !border-0 bg-gradient-to-br from-brand-600 via-violet-600 to-fuchsia-600 !p-0 text-white">
        <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-12 -left-8 size-40 rounded-full bg-amber-300/20 blur-2xl" />
        <div className="relative p-5">
          <p className="text-sm font-medium text-white/80">Solde disponible</p>
          <p className="mt-1 text-4xl font-black tracking-tight tabular-nums">{formatEuro(balance, true)}</p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
              <span className="flex items-center gap-1 text-xs text-white/75">
                <ArrowUpRight className="size-3.5" /> Revenus
              </span>
              <p className="mt-0.5 text-lg font-bold">{formatEuro(accountSummary.monthlyIncome)}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
              <span className="flex items-center gap-1 text-xs text-white/75">
                <ArrowDownRight className="size-3.5" /> Dépenses
              </span>
              <p className="mt-0.5 text-lg font-bold">{formatEuro(accountSummary.monthlyExpenses)}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Savings goal + level */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="flex flex-col items-center justify-center">
          <CircularProgress value={savingsPct} size={104} stroke={9}>
            <div className="text-center">
              <p className="text-lg font-black text-slate-800 dark:text-white">{Math.round(savingsPct * 100)}%</p>
              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">objectif</p>
            </div>
          </CircularProgress>
          <p className="mt-2 text-center text-xs font-semibold text-slate-600 dark:text-slate-300">
            Épargne {formatEuro(accountSummary.savings)} / {formatEuro(accountSummary.savingsGoal)}
          </p>
        </Card>

        <Card className="flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <Chip className="bg-amber-500/15 text-amber-500 dark:text-amber-400">
              <Zap className="size-3 fill-current" /> Niveau {level.level}
            </Chip>
            <TrendingUp className="size-4 text-emerald-500" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight text-slate-800 dark:text-white">{level.title}</p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              {level.isMax ? 'Niveau max atteint 🎉' : `Plus que ${level.xpToNext} XP`}
            </p>
          </div>
          <div className="mt-2 flex items-end justify-between gap-2">
            <div className="flex-1">
              <ProgressBar value={level.progress} height="h-2" />
            </div>
            <Sparkline data={accountSummary.savingsTrend} className="h-7 w-14" stroke="#34d399" />
          </div>
        </Card>
      </div>

      {/* Daily quest highlight */}
      <section>
        <SectionTitle
          action={
            <button
              onClick={() => onNavigate('challenges')}
              className="flex items-center text-xs font-semibold text-brand-500 dark:text-brand-400"
            >
              Tout voir <ChevronRight className="size-4" />
            </button>
          }
        >
          Défi du jour
        </SectionTitle>
        <Card className="relative overflow-hidden">
          <div className="flex items-start gap-3">
            <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-white">
              <Icon name={quest.icon} className="size-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="font-bold text-slate-800 dark:text-white">{quest.title}</p>
                <Chip className="bg-amber-500/15 text-amber-500 dark:text-amber-400">+{quest.xp} XP</Chip>
              </div>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{quest.description}</p>
              <button
                disabled={questDone}
                onClick={() => completeChallenge(quest.id, quest.xp, quest.title)}
                className={cx(
                  'mt-3 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition active:scale-95',
                  questDone
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : 'bg-gradient-to-r from-brand-500 to-fuchsia-500 text-white shadow-lg shadow-brand-500/30',
                )}
              >
                {questDone ? (
                  <>
                    <Sparkles className="size-4" /> Terminé !
                  </>
                ) : (
                  <>
                    <Target className="size-4" /> Relever le défi
                  </>
                )}
              </button>
            </div>
          </div>
        </Card>
      </section>

      {/* Budget breakdown */}
      <section>
        <SectionTitle>Budget du mois</SectionTitle>
        <Card className="space-y-3.5">
          {budgetCategories.map((cat) => {
            const ratio = cat.spent / cat.budget
            const over = ratio > 1
            return (
              <div key={cat.id}>
                <div className="mb-1.5 flex items-center gap-2.5">
                  <div className={cx('grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-white', cat.color)}>
                    <Icon name={cat.icon} className="size-4" />
                  </div>
                  <span className="flex-1 text-sm font-semibold text-slate-700 dark:text-slate-200">{cat.label}</span>
                  <span className={cx('text-xs font-bold tabular-nums', over ? 'text-rose-500' : 'text-slate-500 dark:text-slate-400')}>
                    {formatEuro(cat.spent)} / {formatEuro(cat.budget)}
                  </span>
                </div>
                <ProgressBar
                  value={ratio}
                  height="h-2"
                  shimmer={false}
                  gradient={over ? 'from-rose-500 to-red-500' : cat.color}
                />
              </div>
            )
          })}
        </Card>
      </section>

      {/* Recent transactions */}
      <section>
        <SectionTitle>Activité récente</SectionTitle>
        <Card className="divide-y divide-slate-100 !p-0 dark:divide-white/5">
          {transactions.slice(0, 5).map((tx) => {
            const income = tx.amount > 0
            return (
              <div key={tx.id} className="flex items-center gap-3 p-3.5">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  <Icon name={tx.icon} className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800 dark:text-white">{tx.label}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{tx.category}</p>
                </div>
                <span className={cx('text-sm font-bold tabular-nums', income ? 'text-emerald-500' : 'text-slate-700 dark:text-slate-200')}>
                  {income ? '+' : ''}
                  {formatEuro(tx.amount, true)}
                </span>
              </div>
            )
          })}
        </Card>
      </section>
    </div>
  )
}
