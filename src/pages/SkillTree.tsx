import { Check, Lock, Network, Sparkles, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { skillNodes } from '../data/mockData'
import type { SkillNode } from '../types'
import { Icon } from '../components/Icon'
import { Card } from '../components/ui'
import { cx } from '../lib/cx'

const BRANCHES: { id: SkillNode['branch']; label: string; color: string }[] = [
  { id: 'budget', label: 'Budget', color: 'from-indigo-500 to-violet-500' },
  { id: 'epargne', label: 'Épargne', color: 'from-emerald-500 to-teal-500' },
  { id: 'invest', label: 'Invest.', color: 'from-fuchsia-500 to-pink-500' },
]

export function SkillTree() {
  const { unlockedSkills, unlockSkill, skillPoints } = useApp()

  const stateOf = (node: SkillNode): 'unlocked' | 'available' | 'locked' => {
    if (unlockedSkills.includes(node.id)) return 'unlocked'
    const hasReqs = node.requires.every((r) => unlockedSkills.includes(r))
    if (hasReqs && skillPoints >= node.cost) return 'available'
    return 'locked'
  }

  return (
    <div className="space-y-5">
      {/* Skill points banner */}
      <Card className="animate-rise !rounded-[28px] !border-0 bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
        <div className="flex items-center gap-4">
          <div className="grid size-14 place-items-center rounded-2xl bg-white/15">
            <Network className="size-7" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-white/80">Points de compétence disponibles</p>
            <p className="flex items-center gap-1.5 text-2xl font-black">
              <Zap className="size-6 fill-amber-300 text-amber-300" />
              {skillPoints}
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs text-white/70">
          Gagne 100 points tous les 100 XP, puis dépense-les pour débloquer de nouvelles compétences financières.
        </p>
      </Card>

      {/* Branch headers */}
      <div className="grid grid-cols-3 gap-2">
        {BRANCHES.map((b) => (
          <div
            key={b.id}
            className={cx('rounded-xl bg-gradient-to-br py-2 text-center text-xs font-bold text-white', b.color)}
          >
            {b.label}
          </div>
        ))}
      </div>

      {/* Tree grid: rows = tiers, cols = branches */}
      <div className="relative grid grid-cols-3 gap-x-2 gap-y-6">
        {[0, 1, 2].map((tier) =>
          BRANCHES.map((branch) => {
            const node = skillNodes.find((n) => n.branch === branch.id && n.tier === tier)
            if (!node) return <div key={`${branch.id}-${tier}`} />
            const status = stateOf(node)
            return (
              <div key={node.id} className="relative flex flex-col items-center">
                {/* connector to the node above */}
                {tier > 0 && (
                  <span
                    className={cx(
                      'absolute -top-6 h-6 w-0.5',
                      status === 'unlocked'
                        ? 'bg-gradient-to-b from-brand-400 to-fuchsia-400'
                        : 'bg-slate-300 dark:bg-white/10',
                    )}
                  />
                )}

                <button
                  disabled={status !== 'available'}
                  onClick={() => unlockSkill(node.id)}
                  className={cx(
                    'group flex w-full flex-col items-center gap-1 rounded-2xl border p-2.5 text-center transition active:scale-95',
                    status === 'unlocked' &&
                      'border-transparent bg-gradient-to-br ' + branch.color + ' text-white shadow-lg',
                    status === 'available' &&
                      'animate-pulse-glow cursor-pointer border-brand-400/60 bg-brand-500/10 text-brand-600 dark:text-brand-300',
                    status === 'locked' &&
                      'border-slate-200 bg-slate-100/60 text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-500',
                  )}
                >
                  <span
                    className={cx(
                      'relative grid size-11 place-items-center rounded-xl',
                      status === 'unlocked' ? 'bg-white/20' : 'bg-white/70 dark:bg-white/10',
                    )}
                  >
                    <Icon name={node.icon} className={cx('size-5', status === 'unlocked' ? 'text-white' : '')} />
                    {status === 'unlocked' && (
                      <span className="absolute -bottom-1 -right-1 grid size-4 place-items-center rounded-full bg-emerald-400 text-emerald-950">
                        <Check className="size-3" />
                      </span>
                    )}
                    {status === 'locked' && (
                      <span className="absolute -bottom-1 -right-1 grid size-4 place-items-center rounded-full bg-slate-400 text-white dark:bg-slate-600">
                        <Lock className="size-2.5" />
                      </span>
                    )}
                  </span>
                  <span className="text-[11px] font-bold leading-tight">{node.label}</span>
                  {status !== 'unlocked' && node.cost > 0 && (
                    <span className="flex items-center gap-0.5 text-[10px] font-bold text-amber-500 dark:text-amber-400">
                      <Zap className="size-2.5 fill-current" />
                      {node.cost}
                    </span>
                  )}
                </button>
              </div>
            )
          }),
        )}
      </div>

      {/* Legend */}
      <Card className="flex items-center justify-around text-[11px] font-semibold text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500" /> Débloqué
        </span>
        <span className="flex items-center gap-1.5">
          <Sparkles className="size-3.5 text-brand-500" /> Disponible
        </span>
        <span className="flex items-center gap-1.5">
          <Lock className="size-3 text-slate-400" /> Verrouillé
        </span>
      </Card>
    </div>
  )
}
