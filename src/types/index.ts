// ------------------------------------------------------------------
// Domain types for Premier Salaire
// ------------------------------------------------------------------

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary'

export type IconName = string // lucide-react icon name

export interface Level {
  level: number
  title: string // RPG rank, e.g. "Apprenti épargnant"
  xpRequired: number // cumulative XP required to reach this level
}

export interface UserProfile {
  id: string
  name: string
  handle: string
  avatar: string // emoji avatar
  title: string
  joinedAt: string
  city: string
  monthlyIncome: number
  streak: number // consecutive active days
}

export interface BudgetCategory {
  id: string
  label: string
  icon: IconName
  spent: number
  budget: number
  color: string // tailwind gradient classes
}

export interface Transaction {
  id: string
  label: string
  category: string
  icon: IconName
  amount: number // negative = expense, positive = income
  date: string
}

export interface Challenge {
  id: string
  title: string
  description: string
  icon: IconName
  xp: number
  reward?: string
  difficulty: 'facile' | 'moyen' | 'difficile'
  duration: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: IconName
  rarity: Rarity
  xp: number
  unlocked: boolean
  progress?: number // 0..1 for locked-but-in-progress
  unlockedAt?: string
}

export interface Lesson {
  id: string
  title: string
  duration: string
  xp: number
}

export interface Course {
  id: string
  title: string
  description: string
  icon: IconName
  color: string
  level: 'Débutant' | 'Intermédiaire' | 'Avancé'
  lessons: Lesson[]
}

export interface SkillNode {
  id: string
  label: string
  icon: IconName
  description: string
  cost: number // XP / skill points required
  tier: number // row in the tree (0 = root)
  branch: 'budget' | 'epargne' | 'invest'
  requires: string[] // ids of prerequisite nodes
}
