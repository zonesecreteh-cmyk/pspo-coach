# Sprint 3 — Increment livré

| | |
|---|---|
| **Durée** | 1 semaine |
| **Date de livraison** | 29/11/2026 |
| **Statut** | ✅ Terminé |

## Sprint Goal

> **Rendre les examens blancs représentatifs de l'examen réel (180 questions équilibrées par thème + tests automatisés), pour qu'un score de 90 % soit une preuve fiable de préparation.**

## Éléments livrés (16 points)

| ID | Élément | Détails techniques |
|---|---|---|
| PBI-15 | Banque de 180 questions (20 par thème) dont 30+ mises en situation PO | `src/data/questions-s3-part1.ts`, `src/data/questions-s3-part2.ts`, fusion dans `src/data/questions.ts` + tirage équilibré round-robin dans `src/lib/quiz.ts` |
| PBI-16 | Tests automatisés du moteur de quiz & gamification | `scripts/test-engine.mjs` (`npm test` via Node Test Runner + esbuild) |

## Vérifications (Definition of Done)

- `npm run check:questions` : 180 questions valides (20 par thème, 0 doublon, 100 % traduites EN/FR).
- `npm test` : 7/7 tests unitaires passés.
- `npm run build` : compilation TypeScript + bundle production + Service Worker PWA OK.
