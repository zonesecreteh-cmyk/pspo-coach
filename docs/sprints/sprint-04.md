# Sprint 4 — Increment livré

| | |
|---|---|
| **Durée** | 1 semaine |
| **Date de livraison** | 29/11/2026 |
| **Statut** | ✅ Terminé |

## Sprint Goal

> **Finaliser l'expérience complète de préparation autonome (Scrum Guide 2020 hors-ligne, plan de révision J-X, favoris/notes et rappel quotidien) pour clôturer le Product Backlog initial.**

## Éléments livrés (18 points)

| ID | Élément | Détails techniques |
|---|---|---|
| PBI-19 | Scrum Guide 2020 intégré (EN/FR) hors-ligne avec recherche | `src/data/scrumGuide.ts`, `src/pages/ScrumGuide.tsx`, route `/guide`, attribution CC BY-SA 4.0 |
| PBI-22 | Plan de révision jusqu'à la date d'examen (Quête du jour) | `computeStudyPlan` dans `src/lib/game.ts`, bannière J-X sur `src/pages/Home.tsx`, sélecteur de date dans `src/pages/Settings.tsx` |
| PBI-23 | Favoris (★) et notes personnelles par question | `src/components/QuestionView.tsx`, persistance dans `src/lib/store.tsx`, mode « Mes favoris » dans `src/pages/Practice.tsx` |
| PBI-24 | Rappel quotidien de révision (notifications) | Vérification périodique dans `src/App.tsx`, configuration + bouton de test dans `src/pages/Settings.tsx` |

## Vérifications (Definition of Done)

- `npm run check:questions` : 180 questions valides (20 par thème).
- `npm test` : 8/8 tests unitaires passés.
- `npm run build` : compilation TypeScript + bundle production + PWA OK.
