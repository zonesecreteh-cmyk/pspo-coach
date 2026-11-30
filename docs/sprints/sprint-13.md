# Sprint 13 — Recentrage

| | |
|---|---|
| **Dates** | du 30/11/2026 au 07/12/2026 (1 semaine) |
| **Product Goal** | Réussir la certification PSPO I du premier coup, avec au moins 90 % à trois examens blancs consécutifs avant l'inscription |
| **Developers** | Claude (assistant IA), avec le Product Owner |

## Point de départ : la Sprint Review du 30/11

En utilisant l'application, le Product Owner a constaté : « je m'y perds, je n'aime pas l'application ». L'audit a confirmé :

| Constat | Mesure |
|---|---|
| Trop de navigation | 8 onglets + 4 pastilles dans la barre du haut |
| Accueil surchargé | 6 blocs ; « Reprendre ma partie » (besoin n°1) noyé au milieu |
| Trop de modes | 7 modes au même niveau (Sprint Express, Boss, Arène, Sauvetage, Survie, Blitz, Flashcards) |
| Jargon de jeu | QG, Quêtes, Boss, Arène, Royaumes… au lieu de mots simples |
| Style « Apple » superficiel | ~490 emojis, 13 dégradés, 105 styles écrits en dur dans les composants |
| Motivation mal ciblée | Les XP récompensaient le **volume** (répondre beaucoup), pas la **préparation** |
| Documentation | Chronologie incohérente (Sprints 3 à 11 « livrés » le même jour), Firebase encore cité partout |

**Leçon de Product Owner :** onze incréments sans Sprint Review ont produit beaucoup d'*output* mais peu d'*outcome*. Sans inspection régulière par le PO, l'équipe optimise ce qu'elle sait mesurer (les fonctionnalités) et non ce qui a de la valeur (réussir l'examen).

## Sprint Planning

### Pourquoi ? → Sprint Goal

> **Rendre l'application simple à utiliser au quotidien, et faire du jeu un moteur de préparation réelle à l'examen.**

### Quoi ? → éléments sélectionnés

PBI-43 à PBI-48 (24 points). Voir [BACKLOG.md](../../BACKLOG.md#sprint-13--recentrage-en-cours-du-3011-au-07122026).

### Comment ? → plan des Developers

| Tâche | Statut |
|---|---|
| Navigation 5 sections + barre d'onglets en bas sur petit écran (`App.tsx`) | ✅ |
| Accueil « Aujourd'hui » en 3 blocs (`Home.tsx`) | ✅ |
| Page « Réviser » regroupant Fiches, Scrum Guide, Flashcards, Carnet + sous-navigation commune | ✅ |
| S'entraîner : liste des thèmes, séance sur mesure repliée, Défis Survie/Blitz en secondaire | ✅ |
| Examens : examen blanc et examen rapide côte à côte, derniers résultats | ✅ |
| Nouvelle couche de motivation (`lib/game.ts`) : Indice de préparation, série de séances, 7 derniers jours, jalons, prochaine action | ✅ |
| Suppression des XP, combos, trophées, missions et des notifications « +20 XP » | ✅ |
| Jeu d'icônes SVG sobre (`Icon.tsx`) et suppression de tous les emojis de l'interface | ✅ |
| Feuille de style réécrite selon le skill apple-design (typographie, matériaux translucides, retour à l'appui, accessibilité) | ✅ |
| Sons limités aux moments utiles : bonne réponse, erreur, examen réussi | ✅ |
| Tests automatisés mis à jour (14 tests, dont 3 sur la nouvelle motivation) | ✅ |
| Documentation remise à jour (PRD, App Flow, Tech Stack, Frontend, Backend, Plan, README, guide) | ✅ |

## La nouvelle couche de motivation, en bref

| Élément | Ce qu'il récompense | Pourquoi c'est utile pour l'examen |
|---|---|---|
| **Séance du jour** | Terminer un petit objectif quotidien (10 questions par défaut, calculé selon la date d'examen) | La régularité bat le bachotage ; la répétition espacée a besoin de passages fréquents |
| **Série** | Les jours consécutifs où la séance est terminée | Crée l'habitude, sans pousser à faire du volume inutile |
| **Indice de préparation** | Couverture (20 %), maîtrise (40 %), derniers examens chronométrés (40 %) | Un seul chiffre qui monte **seulement** si l'on progresse vraiment |
| **Jalons** | 9 étapes ordonnées jusqu'au Product Goal | Donne un chemin et un sentiment d'accomplissement |
| **Prochaine action** | Une recommandation unique (thème faible, examen rapide, examen blanc) | Supprime l'hésitation « par quoi je commence ? » |

## Increment

Vérifications de la Definition of Done :
- `npm run typecheck` : ✅ aucune erreur
- `npm run build` : ✅
- `npm test` : ✅ 14 tests réussis
- `npm run check:questions` : ✅ 207 questions valides
- Captures d'écran vérifiées en mode clair/sombre et sur petit écran : ✅
- **Déploiement Netlify : ⏳ à faire** (voir ci-dessous)

## Sprint Review (à faire par le Product Owner, le 07/12)

- [ ] Je sais en 2 secondes quoi faire en ouvrant l'application
- [ ] Je retrouve ma partie commencée sur l'autre ordinateur en haut de l'accueil
- [ ] La séance du jour me donne envie de revenir le lendemain
- [ ] L'Indice de préparation me paraît juste par rapport à mon niveau réel
- [ ] Les écrans Examens, S'entraîner et Réviser sont clairs
- [ ] Ce que je change dans le backlog : …

## Sprint Retrospective

| Ce qui a bien fonctionné | À améliorer | Action |
|---|---|---|
| Audit factuel avant de refaire (mesures, captures) | Aucun Sprint Review pendant les incréments du 29/11 | Une Sprint Review du PO à la fin de **chaque** Sprint, même court |
| Décisions prises par le PO à partir d'options présentées | Fonctionnalités ajoutées sans besoin exprimé | Tout nouvel élément doit être relié à un besoin (table de traçabilité du BACKLOG) |
| Couche de jeu gardée mais reliée au Product Goal | Pas d'historique Git du projet | PBI-49 en tête du backlog |
