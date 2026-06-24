# 💸 Premier Salaire

> Apprends à gérer ton argent en jouant. Une application mobile-first, pensée
> pour les 18–30 ans, qui transforme l'éducation financière en aventure RPG.

**Premier Salaire** combine un tableau de bord financier clair avec une couche
de gamification complète : XP, niveaux, succès, défis quotidiens, parcours
éducatifs et arbre de compétences. Le tout dans une interface premium, animée,
avec mode sombre, prête à déployer sur **Cloudflare Pages**.

## ✨ Fonctionnalités

| Fonction | Description |
| --- | --- |
| 📊 **Tableau de bord** | Solde, revenus/dépenses, objectif d'épargne, budget par catégorie et activité récente. |
| ⚡ **Système d'XP** | Gagne de l'XP en relevant des défis et en suivant des leçons. |
| 🏆 **Niveaux** | 10 rangs RPG, du « Novice du portefeuille » à la « Légende de la finance ». |
| 🎖️ **Succès** | Badges à 4 raretés (commun → légendaire) avec progression. |
| ⚔️ **Défis quotidiens** | Des quêtes concrètes pour adopter de bonnes habitudes. |
| 🎓 **Parcours éducatifs** | 4 parcours, leçons déblocables une à une. |
| 🌳 **Arbre de compétences** | Dépense tes points pour débloquer des compétences sur 3 branches. |
| 👤 **Profil** | Stats, avatar, niveau, succès et réglages. |
| 🌙 **Mode sombre** | Activé par défaut, mémorisé localement. |
| 📱 **Responsive mobile** | Conçu mobile-first avec navigation par onglets. |

La progression (XP, défis, leçons, compétences, thème) est **sauvegardée dans
le navigateur** (`localStorage`). Le bouton *Réinitialiser* du profil remet les
données de démonstration.

## 🛠️ Stack technique

- **React 19** + **TypeScript**
- **Vite 8** (build ultra-rapide)
- **Tailwind CSS v4** (design tokens, mode sombre, animations custom)
- **lucide-react** (icônes)

Aucune dépendance backend : les données sont **fictives** (`src/data/mockData.ts`)
pour une démo immédiatement fonctionnelle.

## 🚀 Démarrage

```bash
npm install      # installe les dépendances
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # build de production -> dist/
npm run preview  # prévisualise le build
npm run lint     # vérifie le code
```

## ☁️ Déploiement sur Cloudflare Pages

1. Pousse ce dépôt sur GitHub.
2. Dans le dashboard Cloudflare → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**, sélectionne le dépôt.
3. Configure le build :
   - **Framework preset** : `Vite`
   - **Build command** : `npm run build`
   - **Build output directory** : `dist`
4. Déploie. Le fichier `public/_redirects` assure le routage SPA.

Déploiement en ligne de commande (Wrangler) :

```bash
npm run build
npx wrangler pages deploy dist --project-name premier-salaire
```

## 📁 Structure

```
src/
├── components/    # UI réutilisable (Card, ProgressBar, BottomNav, TopBar…)
├── context/       # AppContext : état global, XP, persistance localStorage
├── data/          # Données fictives de démonstration
├── lib/           # Helpers (niveaux, format €, animations, navigation)
├── pages/         # Dashboard, Challenges, Courses, SkillTree, Profile
├── types/         # Types TypeScript du domaine
├── App.tsx        # Shell + navigation par onglets
└── main.tsx       # Point d'entrée
```

---

Données fictives à but de démonstration — ceci n'est pas un conseil financier.
