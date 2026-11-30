# 05 — BACKEND STRUCTURE — architecture, données, calculs

*Mis à jour le 30/11/2026 (Supabase + couche de motivation du Sprint 13).*

## 1. Architecture

```
┌─────────────────────────── Application (PWA, navigateur) ───────────────────────────┐
│  Pages React ──► useData() ──► DataProvider (src/lib/store.tsx)                      │
│                                     │                                                │
│                    ┌────────────────┴────────────────┐                               │
│              Backend cloud                      Backend local                        │
│        (Supabase + copie locale)               (localStorage)                        │
│  Moteur : src/lib/quiz.ts (sessions, notation)   src/lib/game.ts (motivation)         │
│  Contenu : src/data/*.ts (207 questions, fiches, Scrum Guide) — dans l'application   │
└──────────────────────────────────────┬───────────────────────────────────────────────┘
                                       │ HTTPS
                ┌──────────────────────┴───────────────────────┐
                │ Supabase (projet pspo-coach, région Paris)    │       Netlify
                │  • Auth (e-mail / Google)                     │  (fichiers de l'app)
                │  • PostgreSQL + Row Level Security            │
                │  • Realtime (synchronisation entre les PC)    │
                └───────────────────────────────────────────────┘
```

Aucun serveur à maintenir : l'application parle directement à Supabase, et la sécurité repose sur le RLS. Les deux backends exposent la même interface (`subscribe`, `saveActive`, `addAttempt`, `mergeProgress`), donc les pages ne savent pas si les données sont locales ou synchronisées.

## 2. Modèle de données (`supabase/schema.sql`)

```
pspo_state     (user_id PK, active jsonb, progress jsonb, updated_at)
pspo_attempts  (user_id, id, data jsonb, finished_at)   PK (user_id, id)
```

### `active` : la partie en cours (une seule)
`id`, `mode` (`daily` · `exam` · `quick` · `practice` · `review` · `survival` · `blitz`), `theme`, `questionIds`, `optionOrder` (ordre mélangé), `answers`, `revealed`, `flagged`, `index`, `elapsedMs`, `timeLimitMs`, `updatedAt`, `device`, `deviceName`.

### `progress` : la progression
| Champ | Contenu |
|---|---|
| `qstats { qid: { seen, correct, box, due, last } }` | Statistiques par question (répétition espacée) |
| `dayLog { 'AAAA-MM-JJ': { n, goal } }` | Questions répondues chaque jour et objectif du jour (**série**) |
| `lessonsRead`, `flashcardsMastered`, `favorites`, `notes` | Révision |
| `examDate`, `reminder`, `lang`, `themePref`, `sound` | Réglages |
| `bestSurvival`, `bestBlitz` | Records des défis |
| `xp`, `streak`, `bestCombo` | *Hérités des incréments 2 à 12, plus affichés ni mis à jour* |

### `pspo_attempts.data` : une séance terminée
`mode`, `theme`, `total`, `correct`, `scorePct`, `passed`, `durationMs`, `finishedAt`, `byTheme`, `questionIds`, `answers`.

## 3. Sécurité

Chaque table a 4 politiques RLS (`select`, `insert`, `update`, `delete`) limitées à `to authenticated` et `(select auth.uid()) = user_id`. La clé « anon » est publique par conception.

## 4. Calculs

### Notation (`quiz.ts`)
Une question est juste si l'ensemble des options choisies est **exactement** celui des bonnes réponses (pas de point partiel, comme à l'examen). `score % = bonnes / total`, réussi si `≥ 85 %`. Examens : tirage **équilibré** sur les 9 thèmes.

### Répétition espacée (Leitner)
| Boîte | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Prochaine révision | immédiate | +1 j | +3 j | +7 j | +21 j |

Bonne réponse : la question monte d'une boîte. Erreur : retour en boîte 1. **Maîtrisée = boîte 3 ou plus.**

### Couche de motivation (`game.ts`, Sprint 13)

**Séance du jour** — `computeStudyPlan` : jusqu'à N questions, prises dans cet ordre : révisions dues, jamais vues, fragiles. N = 10 par défaut ; avec une date d'examen, `N = clamp(10, 40, ⌈questions non maîtrisées × 1,5 / jours restants⌉)`.

**Série** — `getStreak` : nombre de jours consécutifs où `dayLog[jour].n ≥ dayLog[jour].goal`. Tant qu'aujourd'hui n'est pas validé, la série part d'hier (elle n'est pas « perdue » le matin).

**Indice de préparation** — `computeReadiness` :

```
indice = 0,2 × % questions vues
       + 0,4 × % questions maîtrisées
       + 0,4 × moyenne des 3 derniers examens chronométrés (blanc ou rapide)
```

| Palier | Seuil |
|---|---|
| Découverte | 0 |
| Fondations | 25 |
| Consolidation | 50 |
| Presque prêt | 75 |
| **Prêt pour l'examen** | uniquement si les **3 derniers examens blancs ≥ 90 %** (Product Goal) |

**Prochaine action** — `nextAction` : maîtrise ≥ 70 % et pas d'examen depuis 2 jours → examen blanc ; maîtrise ≥ 40 % → examen rapide ; sinon → 10 questions sur le thème le moins maîtrisé.

**Jalons** — `computeMilestones` : 9 étapes ordonnées. Première séance → 9 fiches lues → tour des 9 thèmes → série de 7 jours → 100 questions maîtrisées → examen rapide réussi → examen blanc réussi → 9 thèmes à 80 % → Product Goal.

### Synchronisation
Écriture après 0,8 s d'inactivité, immédiate à la pause ou à la fermeture. Temps enregistré toutes les 15 s, uniquement quand la fenêtre est visible. Un appareil adopte l'état distant s'il vient d'un autre appareil et qu'il est plus récent (`updatedAt`).
