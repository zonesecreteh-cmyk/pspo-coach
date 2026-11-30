# Sprint 9 — Increment livré

| | |
|---|---|
| **Durée** | 1 semaine |
| **Date de livraison** | 29/11/2026 |
| **Statut** | ✅ Terminé |

## Sprint Goal

> **Centraliser toutes les notes, favoris et erreurs dans un Carnet d'étude recherchable et ajouter un mode Blitz 3 min pour travailler la vitesse de lecture sous pression.**

## Éléments livrés (8 points)

| ID | Élément | Détails techniques |
|---|---|---|
| PBI-36 | Carnet d'étude & Recherche dans les 207 questions (`/notebook`) | `src/pages/Notebook.tsx`, route `/notebook` dans `src/App.tsx`, bouton dans `src/pages/Practice.tsx` |
| PBI-37 | Mode Arcade Blitz 3 min + record `bestBlitz` + trophée « Éclair du Backlog » | `mode: 'blitz'` dans `src/types.ts`, `src/lib/quiz.ts`, `src/lib/game.ts`, `src/lib/store.tsx`, `src/pages/SessionPage.tsx`, `src/pages/Home.tsx`, `src/pages/ProgressPage.tsx` |

## Vérifications (Definition of Done)

- `npm test` : 12/12 tests unitaires passés.
- `npm run build` : compilation TypeScript + bundle production + PWA OK.
