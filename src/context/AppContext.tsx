import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  STARTING_XP,
  completedLessonIds as seedLessons,
  skillNodes,
  unlockedSkillIds as seedSkills,
} from '../data/mockData'
import { getLevelState, type LevelState } from '../lib/levels'

const STORAGE_KEY = 'premier-salaire:v1'

interface Toast {
  id: number
  title: string
  subtitle?: string
  kind: 'xp' | 'level' | 'skill' | 'info'
}

interface PersistState {
  xp: number
  completedChallenges: string[]
  completedLessons: string[]
  unlockedSkills: string[]
  dark: boolean
}

interface AppContextValue {
  xp: number
  level: LevelState
  dark: boolean
  toggleDark: () => void
  completedChallenges: string[]
  completedLessons: string[]
  unlockedSkills: string[]
  toasts: Toast[]
  skillPoints: number
  completeChallenge: (id: string, xp: number, title: string) => void
  toggleLesson: (id: string, xp: number, title: string) => void
  unlockSkill: (id: string) => boolean
  resetProgress: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

function loadState(): PersistState {
  const fallback: PersistState = {
    xp: STARTING_XP,
    completedChallenges: [],
    completedLessons: seedLessons,
    unlockedSkills: seedSkills,
    dark: true,
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    return { ...fallback, ...(JSON.parse(raw) as Partial<PersistState>) }
  } catch {
    return fallback
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistState>(loadState)
  const [toasts, setToasts] = useState<Toast[]>([])

  // Persist to localStorage on every change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* ignore quota / private mode errors */
    }
  }, [state])

  // Reflect dark mode on <html>.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.dark)
  }, [state.dark])

  const pushToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { ...toast, id }])
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id))
    }, 3200)
  }, [])

  const level = useMemo(() => getLevelState(state.xp), [state.xp])

  // 1 skill point earned per 100 XP, minus what's already been spent.
  const skillPoints = useMemo(() => {
    const earned = Math.floor(state.xp / 100)
    const spent = skillNodes
      .filter((n) => state.unlockedSkills.includes(n.id))
      .reduce((sum, n) => sum + n.cost, 0)
    return Math.max(0, earned * 100 - spent) // expressed in XP-points
  }, [state.xp, state.unlockedSkills])

  const grantXp = useCallback(
    (amount: number, title: string, subtitle?: string) => {
      setState((prev) => {
        const before = getLevelState(prev.xp).level
        const after = getLevelState(prev.xp + amount).level
        if (after > before) {
          window.setTimeout(
            () =>
              pushToast({
                kind: 'level',
                title: `Niveau ${after} atteint !`,
                subtitle: getLevelState(prev.xp + amount).title,
              }),
            300,
          )
        }
        return { ...prev, xp: prev.xp + amount }
      })
      pushToast({ kind: 'xp', title, subtitle })
    },
    [pushToast],
  )

  const completeChallenge = useCallback(
    (id: string, xp: number, title: string) => {
      if (state.completedChallenges.includes(id)) return // already done, no double XP
      setState((prev) => ({
        ...prev,
        completedChallenges: [...prev.completedChallenges, id],
      }))
      grantXp(xp, `+${xp} XP`, `Défi : ${title}`)
    },
    [grantXp, state.completedChallenges],
  )

  const toggleLesson = useCallback(
    (id: string, xp: number, title: string) => {
      const wasDone = state.completedLessons.includes(id)
      setState((prev) => ({
        ...prev,
        completedLessons: wasDone
          ? prev.completedLessons.filter((x) => x !== id)
          : [...prev.completedLessons, id],
      }))
      // Award XP only when a lesson is newly completed.
      if (!wasDone) grantXp(xp, `+${xp} XP`, `Leçon : ${title}`)
    },
    [grantXp, state.completedLessons],
  )

  const unlockSkill = useCallback(
    (id: string): boolean => {
      const node = skillNodes.find((n) => n.id === id)
      if (!node) return false
      let ok = false
      setState((prev) => {
        if (prev.unlockedSkills.includes(id)) return prev
        const hasReqs = node.requires.every((r) => prev.unlockedSkills.includes(r))
        const earned = Math.floor(prev.xp / 100) * 100
        const spent = skillNodes
          .filter((n) => prev.unlockedSkills.includes(n.id))
          .reduce((s, n) => s + n.cost, 0)
        const available = earned - spent
        if (!hasReqs || available < node.cost) return prev
        ok = true
        return { ...prev, unlockedSkills: [...prev.unlockedSkills, id] }
      })
      if (ok) {
        pushToast({ kind: 'skill', title: 'Compétence débloquée !', subtitle: node.label })
      }
      return ok
    },
    [pushToast],
  )

  const toggleDark = useCallback(() => {
    setState((prev) => ({ ...prev, dark: !prev.dark }))
  }, [])

  const resetProgress = useCallback(() => {
    setState({
      xp: STARTING_XP,
      completedChallenges: [],
      completedLessons: seedLessons,
      unlockedSkills: seedSkills,
      dark: state.dark,
    })
    pushToast({ kind: 'info', title: 'Progression réinitialisée' })
  }, [pushToast, state.dark])

  const value: AppContextValue = {
    xp: state.xp,
    level,
    dark: state.dark,
    toggleDark,
    completedChallenges: state.completedChallenges,
    completedLessons: state.completedLessons,
    unlockedSkills: state.unlockedSkills,
    toasts,
    skillPoints,
    completeChallenge,
    toggleLesson,
    unlockSkill,
    resetProgress,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
