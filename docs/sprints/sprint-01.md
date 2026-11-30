# Sprint 1 — MVP synchronisé

| | |
|---|---|
| **Durée** | 1 semaine (timebox fixe) |
| **Dates** | du 27/11/2026 au 04/12/2026 |
| **Product Goal** | Réussir la certification PSPO I du premier coup, avec au moins 90 % à trois examens blancs consécutifs avant l'inscription |

## Sprint Planning

### Pourquoi ce Sprint a-t-il de la valeur ? → Sprint Goal

> **Pouvoir s'entraîner dès maintenant à l'examen PSPO I sur les deux ordinateurs, en reprenant n'importe quel challenge là où on l'a laissé.**

### Quoi ? → éléments sélectionnés

PBI-01 à PBI-14 (voir [Product Backlog](../../BACKLOG.md)), soit 69 points.

### Comment ? → plan des Developers

| Tâche | Statut |
|---|---|
| Initialiser le projet Vite + React + TypeScript | ✅ |
| Configurer la PWA (manifest, icônes, service worker, cache hors-ligne) | ✅ |
| Intégrer Firebase : authentification Google et Firestore avec cache persistant | ✅ |
| Couche de données à double backend (Firestore synchronisé / local) | ✅ |
| Moteur de session : tirage, mélange des options, chronomètre, enregistrement continu | ✅ |
| Reprise multi-appareils : adoption de l'état distant le plus récent | ✅ |
| Rédiger 90 questions bilingues + explications + références | ✅ |
| Rédiger 9 fiches de cours | ✅ |
| Répétition espacée (boîtes de Leitner) | ✅ |
| Pages : accueil, examen, entraînement, session, résultats, fiches, progression, réglages, connexion | ✅ |
| Règles de sécurité Firestore | ✅ |
| Script de vérification de la banque de questions | ✅ |
| Guide d'installation sur les deux PC | ✅ |

## Increment

Increment 1 : toutes les tâches ci-dessus respectent la [Definition of Done](../06_IMPLEMENTATION_PLAN.md), à l'exception du déploiement, qui nécessite la création de votre projet Firebase (voir [guide d'installation](../guide-installation.md)).

> ⚠️ Tant que le déploiement n'est pas fait, l'Increment n'est pas « Done » au sens de la DoD. C'est la première action à mener.

## Sprint Review (à faire par le Product Owner)

Inspectez l'Increment et notez ici vos retours :

- [ ] L'application s'installe et s'épingle sur le PC principal
- [ ] L'application s'installe et s'épingle sur le portable
- [ ] Un examen commencé sur le PC principal se reprend sur le portable
- [ ] Les questions et explications sont claires
- [ ] Ce que j'aimerais changer : …
- [ ] Ajustements du Product Backlog décidés : …

## Sprint Retrospective

| Ce qui a bien fonctionné | À améliorer | Action pour le Sprint 2 |
|---|---|---|
| Choix d'une PWA : une seule base de code, mises à jour automatiques sur les deux PC | Banque de 90 questions : un examen de 80 questions revoit presque toutes les questions | PBI-15 placé en tête du backlog |
| Mode local de secours : l'app fonctionne même sans Firebase | Pas encore de tests automatisés | Ajouter Vitest à la DoD (PBI-16) |
| Contrôle automatique de la cohérence des questions | | |
