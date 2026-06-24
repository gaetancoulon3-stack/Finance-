import type {
  Achievement,
  BudgetCategory,
  Challenge,
  Course,
  SkillNode,
  Transaction,
  UserProfile,
} from '../types'

// ------------------------------------------------------------------
// Demo user
// ------------------------------------------------------------------
export const mockUser: UserProfile = {
  id: 'usr_001',
  name: 'Léa Moreau',
  handle: '@lea.moreau',
  avatar: '🦊',
  title: 'Gardienne du budget',
  joinedAt: '2026-01-12',
  city: 'Lyon',
  monthlyIncome: 1850,
  streak: 12,
}

// Starting XP for the demo so the profile already feels "lived-in".
export const STARTING_XP = 720

// ------------------------------------------------------------------
// Account summary
// ------------------------------------------------------------------
export const accountSummary = {
  balance: 2438.57,
  savings: 1260,
  savingsGoal: 3000,
  monthlyIncome: 1850,
  monthlyExpenses: 1187.43,
  // 6-month savings trend for the mini sparkline
  savingsTrend: [320, 540, 690, 880, 1040, 1260],
}

// ------------------------------------------------------------------
// Budget breakdown (current month)
// ------------------------------------------------------------------
export const budgetCategories: BudgetCategory[] = [
  {
    id: 'logement',
    label: 'Logement',
    icon: 'Home',
    spent: 620,
    budget: 700,
    color: 'from-indigo-500 to-violet-500',
  },
  {
    id: 'courses',
    label: 'Courses',
    icon: 'ShoppingCart',
    spent: 248,
    budget: 280,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'transport',
    label: 'Transport',
    icon: 'Bus',
    spent: 74,
    budget: 90,
    color: 'from-sky-500 to-cyan-500',
  },
  {
    id: 'loisirs',
    label: 'Loisirs',
    icon: 'Gamepad2',
    spent: 132,
    budget: 120,
    color: 'from-fuchsia-500 to-pink-500',
  },
  {
    id: 'abonnements',
    label: 'Abonnements',
    icon: 'Repeat',
    spent: 41.43,
    budget: 50,
    color: 'from-amber-500 to-orange-500',
  },
]

// ------------------------------------------------------------------
// Recent transactions
// ------------------------------------------------------------------
export const transactions: Transaction[] = [
  { id: 't1', label: 'Salaire — Juin', category: 'Revenu', icon: 'Wallet', amount: 1850, date: '2026-06-01' },
  { id: 't2', label: 'Loyer', category: 'Logement', icon: 'Home', amount: -620, date: '2026-06-03' },
  { id: 't3', label: 'Carrefour', category: 'Courses', icon: 'ShoppingCart', amount: -63.2, date: '2026-06-18' },
  { id: 't4', label: 'Spotify', category: 'Abonnements', icon: 'Music', amount: -11.99, date: '2026-06-15' },
  { id: 't5', label: 'Cinéma Pathé', category: 'Loisirs', icon: 'Clapperboard', amount: -24, date: '2026-06-14' },
  { id: 't6', label: 'Virement épargne', category: 'Épargne', icon: 'PiggyBank', amount: -220, date: '2026-06-05' },
  { id: 't7', label: 'TCL Abonnement', category: 'Transport', icon: 'Bus', amount: -34, date: '2026-06-08' },
]

// ------------------------------------------------------------------
// Daily challenges (quests)
// ------------------------------------------------------------------
export const challenges: Challenge[] = [
  {
    id: 'c1',
    title: 'Journée sans dépense',
    description: 'Passe une journée entière sans dépenser un seul euro.',
    icon: 'ShieldCheck',
    xp: 50,
    difficulty: 'moyen',
    duration: '1 jour',
    reward: 'Badge “Frugal”',
  },
  {
    id: 'c2',
    title: 'Note tes dépenses',
    description: 'Enregistre toutes tes dépenses de la journée dans l’app.',
    icon: 'NotebookPen',
    xp: 30,
    difficulty: 'facile',
    duration: '5 min',
  },
  {
    id: 'c3',
    title: 'Café maison',
    description: 'Prépare ton café à la maison au lieu de l’acheter.',
    icon: 'Coffee',
    xp: 20,
    difficulty: 'facile',
    duration: '1 jour',
  },
  {
    id: 'c4',
    title: 'Vire 10% à l’épargne',
    description: 'Mets de côté 10% de ton dernier salaire automatiquement.',
    icon: 'PiggyBank',
    xp: 80,
    difficulty: 'difficile',
    duration: '10 min',
    reward: '+1 point de compétence',
  },
  {
    id: 'c5',
    title: 'Traque un abonnement',
    description: 'Identifie un abonnement inutilisé et résilie-le.',
    icon: 'ScissorsLineDashed',
    xp: 60,
    difficulty: 'moyen',
    duration: '15 min',
  },
]

// ------------------------------------------------------------------
// Achievements
// ------------------------------------------------------------------
export const achievements: Achievement[] = [
  {
    id: 'a1',
    title: 'Premier pas',
    description: 'Crée ton compte et complète ton profil.',
    icon: 'Footprints',
    rarity: 'common',
    xp: 25,
    unlocked: true,
    unlockedAt: '2026-01-12',
  },
  {
    id: 'a2',
    title: 'Série de feu',
    description: 'Atteins 7 jours d’activité consécutifs.',
    icon: 'Flame',
    rarity: 'rare',
    xp: 75,
    unlocked: true,
    unlockedAt: '2026-02-03',
  },
  {
    id: 'a3',
    title: 'Premier 1 000 €',
    description: 'Atteins 1 000 € d’épargne totale.',
    icon: 'Coins',
    rarity: 'epic',
    xp: 150,
    unlocked: true,
    unlockedAt: '2026-05-21',
  },
  {
    id: 'a4',
    title: 'Budget parfait',
    description: 'Respecte toutes tes catégories de budget pendant un mois.',
    icon: 'Target',
    rarity: 'epic',
    xp: 200,
    unlocked: false,
    progress: 0.8,
  },
  {
    id: 'a5',
    title: 'Chasseur d’abonnements',
    description: 'Résilie 3 abonnements inutiles.',
    icon: 'ScissorsLineDashed',
    rarity: 'rare',
    xp: 90,
    unlocked: false,
    progress: 0.33,
  },
  {
    id: 'a6',
    title: 'Investisseur né',
    description: 'Termine le parcours “Premiers investissements”.',
    icon: 'TrendingUp',
    rarity: 'legendary',
    xp: 300,
    unlocked: false,
    progress: 0.15,
  },
  {
    id: 'a7',
    title: 'Maître du zen',
    description: 'Constitue un fonds d’urgence de 3 mois de dépenses.',
    icon: 'Sparkles',
    rarity: 'legendary',
    xp: 350,
    unlocked: false,
    progress: 0.4,
  },
  {
    id: 'a8',
    title: 'Collectionneur',
    description: 'Débloque 10 succès.',
    icon: 'Medal',
    rarity: 'epic',
    xp: 120,
    unlocked: false,
    progress: 0.3,
  },
]

// ------------------------------------------------------------------
// Educational courses (learning paths)
// ------------------------------------------------------------------
export const courses: Course[] = [
  {
    id: 'p1',
    title: 'Les bases du budget',
    description: 'Comprendre tes revenus, tes dépenses et la règle des 50/30/20.',
    icon: 'Wallet',
    color: 'from-indigo-500 to-violet-600',
    level: 'Débutant',
    lessons: [
      { id: 'p1l1', title: 'Qu’est-ce qu’un budget ?', duration: '4 min', xp: 20 },
      { id: 'p1l2', title: 'Revenus vs dépenses', duration: '5 min', xp: 20 },
      { id: 'p1l3', title: 'La règle 50/30/20', duration: '6 min', xp: 30 },
      { id: 'p1l4', title: 'Créer ton premier budget', duration: '8 min', xp: 40 },
    ],
  },
  {
    id: 'p2',
    title: 'L’art de l’épargne',
    description: 'Fonds d’urgence, épargne automatique et objectifs.',
    icon: 'PiggyBank',
    color: 'from-emerald-500 to-teal-600',
    level: 'Débutant',
    lessons: [
      { id: 'p2l1', title: 'Pourquoi épargner ?', duration: '4 min', xp: 20 },
      { id: 'p2l2', title: 'Le fonds d’urgence', duration: '6 min', xp: 30 },
      { id: 'p2l3', title: 'Payer-toi en premier', duration: '5 min', xp: 30 },
      { id: 'p2l4', title: 'Automatiser ton épargne', duration: '7 min', xp: 40 },
    ],
  },
  {
    id: 'p3',
    title: 'Dompter le crédit',
    description: 'Découvert, crédit conso et bonnes pratiques.',
    icon: 'CreditCard',
    color: 'from-amber-500 to-orange-600',
    level: 'Intermédiaire',
    lessons: [
      { id: 'p3l1', title: 'Comment fonctionne le crédit', duration: '6 min', xp: 30 },
      { id: 'p3l2', title: 'Le coût réel d’un crédit', duration: '7 min', xp: 40 },
      { id: 'p3l3', title: 'Éviter le découvert', duration: '5 min', xp: 30 },
    ],
  },
  {
    id: 'p4',
    title: 'Premiers investissements',
    description: 'Intérêts composés, livrets, et bases de la bourse.',
    icon: 'TrendingUp',
    color: 'from-fuchsia-500 to-pink-600',
    level: 'Avancé',
    lessons: [
      { id: 'p4l1', title: 'La magie des intérêts composés', duration: '6 min', xp: 40 },
      { id: 'p4l2', title: 'Livret A, LDDS & cie', duration: '5 min', xp: 30 },
      { id: 'p4l3', title: 'C’est quoi une action ?', duration: '7 min', xp: 40 },
      { id: 'p4l4', title: 'Diversifier avec les ETF', duration: '8 min', xp: 50 },
      { id: 'p4l5', title: 'Investir sur le long terme', duration: '6 min', xp: 40 },
    ],
  },
]

// Lessons that are already completed in the demo.
export const completedLessonIds = ['p1l1', 'p1l2', 'p1l3', 'p1l4', 'p2l1', 'p2l2']

// ------------------------------------------------------------------
// Skill tree
// ------------------------------------------------------------------
export const skillNodes: SkillNode[] = [
  // Branch: Budget
  { id: 's_budget_root', label: 'Budget 101', icon: 'Wallet', description: 'Débloque le suivi de budget mensuel.', cost: 0, tier: 0, branch: 'budget', requires: [] },
  { id: 's_tracking', label: 'Suivi auto', icon: 'ScanLine', description: 'Catégorisation automatique des dépenses.', cost: 100, tier: 1, branch: 'budget', requires: ['s_budget_root'] },
  { id: 's_alerts', label: 'Alertes', icon: 'BellRing', description: 'Sois prévenu avant de dépasser ton budget.', cost: 150, tier: 2, branch: 'budget', requires: ['s_tracking'] },

  // Branch: Épargne
  { id: 's_save_root', label: 'Épargne 101', icon: 'PiggyBank', description: 'Débloque les objectifs d’épargne.', cost: 0, tier: 0, branch: 'epargne', requires: [] },
  { id: 's_auto_save', label: 'Épargne auto', icon: 'Repeat', description: 'Virements automatiques chaque mois.', cost: 120, tier: 1, branch: 'epargne', requires: ['s_save_root'] },
  { id: 's_emergency', label: 'Fonds d’urgence', icon: 'ShieldCheck', description: 'Constitue un matelas de sécurité.', cost: 200, tier: 2, branch: 'epargne', requires: ['s_auto_save'] },

  // Branch: Investissement
  { id: 's_invest_root', label: 'Invest 101', icon: 'TrendingUp', description: 'Comprends les intérêts composés.', cost: 0, tier: 0, branch: 'invest', requires: [] },
  { id: 's_livrets', label: 'Livrets', icon: 'Landmark', description: 'Optimise tes livrets réglementés.', cost: 140, tier: 1, branch: 'invest', requires: ['s_invest_root'] },
  { id: 's_etf', label: 'ETF & Bourse', icon: 'LineChart', description: 'Investis sur les marchés en diversifiant.', cost: 260, tier: 2, branch: 'invest', requires: ['s_livrets'] },
]

// Skills already unlocked in the demo.
export const unlockedSkillIds = ['s_budget_root', 's_tracking', 's_save_root', 's_invest_root']
