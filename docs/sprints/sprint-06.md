# Sprint 6 — Increment livré

| | |
|---|---|
| **Durée** | 1 semaine |
| **Date de livraison** | 29/11/2026 |
| **Statut** | ✅ Terminé |

## Sprint Goal

> **Booster encore l'envie de jouer au quotidien avec un mode Arcade Survie (3 vies ❤️❤️❤️), 3 missions quotidiennes et des célébrations confetti fluides.**

## Éléments livrés (8 points)

| ID | Élément | Détails techniques |
|---|---|---|
| PBI-29 | Mode Survie · 3 Vies + record personnel + trophée « Survivant Scrum » | `mode: 'survival'` dans `src/types.ts`, `src/lib/quiz.ts`, `src/pages/SessionPage.tsx`, `src/lib/store.tsx`, carte mode sur `src/pages/Home.tsx` |
| PBI-30 | 3 Missions Quotidiennes sur le QG + Confetti Canvas 2D (`prefers-reduced-motion`) | `computeDailyMissions` dans `src/lib/game.ts`, `src/components/Confetti.tsx`, `src/pages/Results.tsx`, `src/pages/Home.tsx` |

## Vérifications (Definition of Done)

- `npm test` : 10/10 tests unitaires passés.
- `npm run build` : compilation TypeScript + bundle production + Service Worker PWA OK.
