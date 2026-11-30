# Sprint 11 — Increment livré

| | |
|---|---|
| **Durée** | 1 semaine |
| **Date de livraison** | 29/11/2026 |
| **Statut** | ✅ Terminé |

## Sprint Goal

> **Remplacer entièrement Firebase par Supabase (PostgreSQL + Row Level Security + Realtime + Auth E-mail & Google) tout en gardant un mode local hors-ligne instantané.**

## Éléments livrés (8 points)

| ID | Élément | Détails techniques |
|---|---|---|
| PBI-40 | Migration complète Firebase → Supabase | `@supabase/supabase-js`, `src/supabase.ts`, `supabase/schema.sql`, migration de `src/lib/store.tsx`, `src/pages/Login.tsx`, `src/pages/Settings.tsx`, `vite.config.ts`, `.env.example`, `docs/guide-installation.md`, suppression de `firebase` |

## Vérifications (Definition of Done)

- `npm test` : 12/12 tests unitaires passés.
- `npm run build` : compilation TypeScript + bundle allégé (`vendor-supabase` bien plus léger que Firebase) + PWA OK.
