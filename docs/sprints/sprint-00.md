# Sprint 0 — Cadrage

| | |
|---|---|
| **Date** | 27/11/2026 |
| **Objectif** | Transformer une idée (« une app pour m'entraîner au PSPO I sur mes deux PC ») en un produit cadré, prêt à être construit |

> Le Scrum Guide ne définit pas de « Sprint 0 » : chaque Sprint doit produire un Increment utile. Ici, le cadrage a été court (une session) et suivi immédiatement du Sprint 1, qui a livré l'application.

## Besoin exprimé par le Product Owner

- Une application pour s'entraîner à la certification PSPO I
- Disponible sur le bureau et épinglée dans la barre des tâches
- Sur deux ordinateurs (PC principal et portable), **synchronisée** : un challenge commencé sur l'un se reprend sur l'autre
- Projet mené en suivant Scrum, avec backlog, objectifs et Definition of Done

## Questions posées au Product Owner et décisions

| Question | Décision du PO |
|---|---|
| Comment synchroniser les deux ordinateurs ? | Firebase |
| Quel type d'application de bureau ? | PWA installable |
| Quelle langue pour les questions ? | Bilingue anglais / français |
| Quelles fonctionnalités dans le MVP ? | Examen blanc, entraînement par thème, fiches, progression |

Détail et justification : [BACKLOG.md](../../BACKLOG.md), section « Décisions du Product Owner ».

## Résultats

- Vision et Product Goal → [01_PRD.md](../01_PRD.md)
- Parcours et écrans → [02_APP_FLOW.md](../02_APP_FLOW.md)
- Choix techniques → [03_TECH_STACK.md](../03_TECH_STACK.md)
- Premier Product Backlog ordonné → [BACKLOG.md](../../BACKLOG.md)
- Definition of Done et cérémonies → [06_IMPLEMENTATION_PLAN.md](../06_IMPLEMENTATION_PLAN.md)

## Ce que j'en retiens (en tant que Product Owner)

- Poser des questions **avant** de construire a évité des choix coûteux à défaire (Electron vs PWA, stockage de la synchro).
- Les décisions techniques ont été prises par le PO sur la base d'options comparées, pas imposées.
