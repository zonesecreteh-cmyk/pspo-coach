# Sprint 8 — Increment livré

| | |
|---|---|
| **Durée** | 1 semaine |
| **Date de livraison** | 29/11/2026 |
| **Statut** | ✅ Terminé |

## Sprint Goal

> **Peaufiner le passage en conditions réelles d'examen (mode Anglais strict, rythme par question, passerelle Scrum.org Open) et faciliter l'installation PWA sur Windows en un clic.**

## Éléments livrés (5 points)

| ID | Élément | Détails techniques |
|---|---|---|
| PBI-33 | Bouton d'installation PWA natif (`⬇ Installer`) dans la topbar | Écoute `beforeinstallprompt` / `appinstalled` dans `src/App.tsx` |
| PBI-34 | Mode Examen Officiel Strict (Anglais seul) + liens Scrum.org Open | `src/pages/ExamStart.tsx` |
| PBI-35 | Rythme `s/question` sur l'écran Résultats + accès rapide Dashboard | `src/pages/Results.tsx` |

## Vérifications (Definition of Done)

- `npm test` : 11/11 tests unitaires passés.
- `npm run build` : compilation TypeScript + bundle production + PWA OK.
