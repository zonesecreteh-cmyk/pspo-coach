# Sprint 7 — Increment livré

| | |
|---|---|
| **Durée** | 1 semaine |
| **Date de livraison** | 29/11/2026 |
| **Statut** | ✅ Terminé |

## Sprint Goal

> **Supprimer la « béquille traduction » avec un mode Anglais d'abord (FR à la demande) et entraîner les vraies subtilités de l'examen Scrum.org grâce à un pack de 27 questions pièges (banque portée à 207 questions).**

## Éléments livrés (8 points)

| ID | Élément | Détails techniques |
|---|---|---|
| PBI-31 | Mode « Anglais d'abord, FR au clic / touche `T` » (`en-hint`) | `src/types.ts`, `src/components/Bi.tsx`, `src/components/QuestionView.tsx`, `src/pages/SessionPage.tsx`, `src/pages/Settings.tsx`, `src/styles.css` |
| PBI-32 | Pack 27 questions « Pièges & Nuances Scrum.org » (207 questions au total, 23 par thème) | `src/data/questions-s7-traps.ts`, `src/data/questions.ts`, accès direct « ⚠️ Pièges d'examen » dans `src/pages/Practice.tsx` |

## Vérifications (Definition of Done)

- `npm run check:questions` : 207 questions valides (23 par thème, 0 doublon).
- `npm test` : 11/11 tests unitaires passés.
- `npm run build` : compilation TypeScript + bundle production + PWA OK.
