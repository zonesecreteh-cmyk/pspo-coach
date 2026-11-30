# Sprint 10 — Increment livré

| | |
|---|---|
| **Durée** | 1 semaine |
| **Date de livraison** | 29/11/2026 |
| **Statut** | ✅ Terminé |

## Sprint Goal

> **Accélérer le démarrage de l'application grâce au code splitting par route/vendeur et offrir un générateur de défi multi-thèmes ciblant les questions non maîtrisées.**

## Éléments livrés (6 points)

| ID | Élément | Détails techniques |
|---|---|---|
| PBI-38 | Lazy-loading des routes + chunks `vendor-firebase`, `vendor-react`, `data-questions` + manifest PWA `apple-design` | `src/App.tsx`, `vite.config.ts` |
| PBI-39 | Défi sur-mesure multi-thèmes + priorisation des questions non maîtrisées | `src/pages/Practice.tsx` |

## Vérifications (Definition of Done)

- `npm test` : 12/12 tests unitaires passés.
- `npm run build` : compilation TypeScript + chunks découpés + Service Worker PWA OK.
