# PSPO Coach

Application de bureau (PWA) pour préparer la certification **Professional Scrum Product Owner I (PSPO I)** de Scrum.org, synchronisée entre plusieurs ordinateurs.

En production : **https://pspo-coach-hugo.netlify.app** (Netlify + Supabase).

| Section | Contenu |
|---|---|
| **Aujourd'hui** | Reprendre la partie en cours (même commencée sur l'autre PC), séance du jour avec série, Indice de préparation |
| **S'entraîner** | 9 thèmes avec correction immédiate, pièges d'examen, favoris, séance sur mesure, défis Survie et Blitz |
| **Examens** | Examen blanc (80 q, 60 min, 85 %) et examen rapide (20 q, 15 min), anglais seul en option |
| **Réviser** | Fiches de cours, Scrum Guide 2020 hors-ligne, flashcards de vocabulaire, carnet (favoris, notes, recherche) |
| **Progression** | Indice de préparation, 9 jalons jusqu'au Product Goal, maîtrise par thème, scores, historique |

207 questions originales et bilingues (anglais comme à l'examen, traduction française), répétition espacée, fonctionnement hors-ligne.

👉 **Pour installer l'application : [docs/guide-installation.md](docs/guide-installation.md)**

## Le projet est mené avec Scrum

### Documents de cadrage (`docs/`)

| # | Fichier | Contenu |
|---|---|---|
| 1 | [01_PRD.md](docs/01_PRD.md) | Vision, problème, persona, Product Goal, KPI, périmètre, risques |
| 2 | [02_APP_FLOW.md](docs/02_APP_FLOW.md) | Parcours utilisateur, écrans, synchronisation, cas d'erreur |
| 3 | [03_TECH_STACK.md](docs/03_TECH_STACK.md) | Choix techniques et comparaisons (PWA ou Electron, Firebase puis Supabase, Netlify) |
| 4 | [04_FRONTEND_GUIDELINES.md](docs/04_FRONTEND_GUIDELINES.md) | Design apple-design : principes, vocabulaire, couleurs, typographie, composants, accessibilité |
| 5 | [05_BACKEND_STRUCTURE.md](docs/05_BACKEND_STRUCTURE.md) | Architecture, modèle de données, sécurité, calculs |
| 6 | [06_IMPLEMENTATION_PLAN.md](docs/06_IMPLEMENTATION_PLAN.md) | Roadmap, sprints, critères pour démarrer et terminer une story (DoD), cérémonies |

### Créés pendant le projet

| Fichier | Contenu |
|---|---|
| [BACKLOG.md](BACKLOG.md) | Décisions du Product Owner datées, user stories, critères d'acceptation |
| [docs/sprints/](docs/sprints/README.md) | Chronologie honnête du projet et bilan de chaque Sprint (0 à 13) |
| [docs/plan-revision-pspo.md](docs/plan-revision-pspo.md) | Plan de révision pour l'examen |
| [docs/guide-installation.md](docs/guide-installation.md) | Installation sur les deux ordinateurs |

### Scrum Team

| Responsabilité | Qui |
|---|---|
| **Product Owner** : maximise la valeur, ordonne le backlog, décide | Vous |
| **Developers** : créent l'Increment selon la DoD | Claude (assistant IA), avec vous |
| **Scrum Master** : veille au respect de Scrum et à l'efficacité | Vous (rôle partagé dans ce projet solo) |

> Dans une vraie organisation, ces trois responsabilités seraient portées par des personnes différentes. Ici, le projet est aussi un exercice pratique du rôle de Product Owner.

## Stack technique

- React 18 + TypeScript + Vite
- `vite-plugin-pwa` : installation sur le bureau, mode hors-ligne, mises à jour automatiques
- Supabase : authentification (e-mail / Google), PostgreSQL avec sécurité par utilisateur (RLS), temps réel
- Netlify : hébergement
- Design : skill `apple-design` (Emil Kowalski, MIT), CSS natif, icônes SVG maison

## Structure

```
src/
  data/               207 questions, fiches, Scrum Guide, thèmes
  lib/store.tsx       synchronisation (Supabase ou local)
  lib/quiz.ts         moteur : tirage, notation, répétition espacée
  lib/game.ts         motivation : séance du jour, série, Indice de préparation, jalons
  components/         Icon, Ring, QuestionView, ReviseNav…
  pages/              écrans de l'application
  styles.css          design system
supabase/schema.sql   tables et sécurité
docs/                 artefacts Scrum et guides
scripts/              tests et vérification des questions
```

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Lancer en local |
| `npm run build` | Construire la version de production |
| `npm test` | Lancer les tests automatisés (DoD) |
| `npm run check:questions` | Vérifier la banque de questions (DoD) |
| `npm run typecheck` | Vérifier le code TypeScript (DoD) |

## Avertissement

Les questions sont **originales**, rédigées à partir du Scrum Guide 2020 et des domaines du PSPO I. Elles ne proviennent pas de l'examen officiel. Scrum.org, PSPO et Professional Scrum Product Owner sont des marques de Scrum.org ; ce projet personnel n'y est pas affilié.
