import { GraduationCap, LayoutDashboard, Network, Swords, User } from 'lucide-react'
import type { TabId } from '../lib/nav'
import { cx } from '../lib/cx'

const ITEMS: { id: TabId; label: string; icon: typeof User }[] = [
  { id: 'dashboard', label: 'Accueil', icon: LayoutDashboard },
  { id: 'challenges', label: 'Défis', icon: Swords },
  { id: 'courses', label: 'Parcours', icon: GraduationCap },
  { id: 'skills', label: 'Compétences', icon: Network },
  { id: 'profile', label: 'Profil', icon: User },
]

export function BottomNav({
  active,
  onChange,
}: {
  active: TabId
  onChange: (id: TabId) => void
}) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2">
      <div className="glass flex items-center justify-between rounded-2xl px-1.5 py-1.5 shadow-lg">
        {ITEMS.map((item) => {
          const ItemIcon = item.icon
          const on = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={cx(
                'relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold transition-colors',
                on ? 'text-white' : 'text-slate-500 dark:text-slate-400',
              )}
            >
              {on && (
                <span className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-br from-brand-500 to-fuchsia-500 shadow-lg shadow-brand-500/30" />
              )}
              <ItemIcon className={cx('size-5 transition-transform', on && 'scale-110')} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
