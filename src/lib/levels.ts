import type { Level } from '../types'

// Cumulative XP curve. Each level needs a bit more than the previous one,
// which keeps early progression fast and rewarding (good for onboarding)
// while still giving long-term goals.
export const LEVELS: Level[] = [
  { level: 1, title: 'Novice du portefeuille', xpRequired: 0 },
  { level: 2, title: 'Apprenti épargnant', xpRequired: 250 },
  { level: 3, title: 'Gardien du budget', xpRequired: 600 },
  { level: 4, title: 'Stratège des dépenses', xpRequired: 1100 },
  { level: 5, title: 'Maître de l’épargne', xpRequired: 1800 },
  { level: 6, title: 'Chevalier des intérêts', xpRequired: 2700 },
  { level: 7, title: 'Architecte financier', xpRequired: 3900 },
  { level: 8, title: 'Investisseur aguerri', xpRequired: 5500 },
  { level: 9, title: 'Sage du patrimoine', xpRequired: 7500 },
  { level: 10, title: 'Légende de la finance', xpRequired: 10000 },
]

export interface LevelState {
  level: number
  title: string
  xpIntoLevel: number
  xpForLevel: number // xp span of the current level
  progress: number // 0..1 within the current level
  nextTitle: string | null
  xpToNext: number // remaining xp to the next level (0 if maxed)
  isMax: boolean
}

export function getLevelState(totalXp: number): LevelState {
  let current = LEVELS[0]
  let next: Level | null = null

  for (let i = 0; i < LEVELS.length; i++) {
    if (totalXp >= LEVELS[i].xpRequired) {
      current = LEVELS[i]
      next = LEVELS[i + 1] ?? null
    }
  }

  const isMax = next === null
  const floor = current.xpRequired
  const ceil = next ? next.xpRequired : current.xpRequired
  const xpForLevel = isMax ? 1 : ceil - floor
  const xpIntoLevel = totalXp - floor

  return {
    level: current.level,
    title: current.title,
    xpIntoLevel,
    xpForLevel,
    progress: isMax ? 1 : Math.min(1, xpIntoLevel / xpForLevel),
    nextTitle: next ? next.title : null,
    xpToNext: isMax ? 0 : ceil - totalXp,
    isMax,
  }
}
