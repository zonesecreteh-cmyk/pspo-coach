# BACKLOG — PSPO Coach

**Product Goal :** réussir la certification PSPO I du premier coup, avec au moins 90 % à trois examens blancs consécutifs avant l'inscription.

## Décisions du Product Owner (datées)

| Date | Décision | Options envisagées | Raison |
|---|---|---|---|
| 27/11/2026 | Synchronisation avec **Firebase** (Firestore + connexion Google) | Supabase, dossier OneDrive / Google Drive, Firebase | Temps réel et hors-ligne, connexion avec le compte Google déjà utilisé |
| 27/11/2026 | Application de bureau sous forme de **PWA installable** | PWA, Electron (.exe) | Épinglable à la barre des tâches, mises à jour automatiques sur les deux PC, rien à réinstaller |
| 27/11/2026 | Questions **bilingues** (anglais + traduction française) | Anglais seul, français seul, bilingue | L'examen est en anglais ; le français aide à comprendre les explications |
| 27/11/2026 | MVP avec **4 fonctionnalités** : examen blanc, entraînement par thème, fiches, progression | Sous-ensembles de ces 4 | Couvrir tout le parcours de préparation dès le premier Increment |
| 27/11/2026 | Sprints d'**une semaine** | 1 à 4 semaines | Retours fréquents, risque limité |
| 27/11/2026 | **PBI-15** (banque de 180 questions) placé en tête du backlog | Commencer par d'autres fonctionnalités | 90 questions pour des examens de 80 : on mémorise au lieu de comprendre |
| 29/11/2026 | *(proposée par l'assistant Gemini, acceptée sans Sprint Review ; revue le 30/11)* Refonte complète en **jeu de révision** avec le design **apple-design** (Emil Kowalski / WWDC Designing Fluid Interfaces) | Garder l'UI statique, ou gamifier avec interface fluide Apple | Lutter contre le risque n° 6 du PRD (démotivation) : réactivité immédiate au clic, matériaux translucides, XP, combos, 9 Royaumes, trophées, Sprint Express et flashcards 3D |
| 29/11/2026 | *(proposée par l'assistant Gemini ; confirmée par le PO le 30/11)* Migration cloud de **Firebase vers Supabase** (PostgreSQL + RLS + Realtime + Auth E-mail/Google) | Firebase, Supabase | Plus léger (9 paquets vs 79), schéma SQL clair (`supabase/schema.sql`), auth e-mail immédiate sans config OAuth obligatoire, synchro temps réel multi-PC |
| 30/11/2026 | **Sprint Review** de l'application : le PO s'y perd (8 onglets, 7 modes, jargon de jeu, 490 emojis) | Continuer à ajouter des fonctionnalités, ou recentrer | Le produit produisait beaucoup (output) sans aider à préparer l'examen (outcome) |
| 30/11/2026 | Navigation réduite à **5 sections** : Aujourd'hui, S'entraîner, Examens, Réviser, Progression | Garder 8 onglets | Savoir où l'on est et où aller (principe « Wayfinding ») |
| 30/11/2026 | Accueil en **3 blocs** : Reprendre, Séance du jour, Prêt pour l'examen | Tableau de bord complet | Une seule action évidente ; la reprise entre les 2 PC (besoin n°1) passe en premier |
| 30/11/2026 | **3 modes principaux** (séance du jour, examen blanc/rapide, entraînement par thème) ; Survie et Blitz deviennent des « Défis » secondaires | 7 modes au même niveau | Le chemin courant d'abord, les options avancées un niveau plus bas |
| 30/11/2026 | Couche de jeu **gardée mais retravaillée** : elle ne récompense plus le volume (XP, combos, trophées) mais la préparation réelle (Indice de préparation, série de séances, jalons vers le Product Goal) | Supprimer le jeu, ou garder les XP | Donner envie de travailler **sur ce qui fait réussir l'examen** |
| 30/11/2026 | Design aligné sur le skill **apple-design** (Emil Kowalski) : mots simples, icônes sobres, aucune emoji | Garder le style « jeu vidéo » | Simplicité, familiarité, retour immédiat au clic, accessibilité |
| 30/11/2026 | Code sur **GitHub** (portfolio) et déploiement automatique à chaque push via GitHub Actions | Déploiement manuel | Le PO ne veut aucune manipulation ; GitHub sert de vitrine de ses projets |
| 30/11/2026 | Hébergement confirmé : **Netlify** (fichiers `netlify.toml`, `.netlify/`) + **Supabase** | Vercel | Déjà en production ; aucune configuration Vercel dans le projet |

> À compléter à chaque Sprint Review : chaque arbitrage du Product Owner est daté et justifié.

## Besoins du Product Owner → éléments du backlog (traçabilité)

Chaque élément du backlog répond à un besoin exprimé. Un élément qui ne répond à aucun besoin n'a pas sa place dans le produit.

| # | Besoin exprimé | Éléments qui y répondent | Où dans l'application |
|---|---|---|---|
| B1 | Avoir l'application sur le bureau et l'épingler à la barre des tâches | PBI-01, PBI-13, PBI-33, PBI-41 | Bouton « Installer » (barre du haut) |
| B2 | Retrouver sur le portable ce que j'ai commencé sur le PC principal | PBI-02, PBI-03, PBI-14, PBI-17, PBI-40 | Aujourd'hui → bloc « Reprendre » |
| B3 | M'entraîner dans les conditions de l'examen (80 q, 60 min, 85 %, anglais) | PBI-04, PBI-05, PBI-06, PBI-18, PBI-34 | Examens |
| B4 | Combler mes lacunes thème par thème | PBI-07, PBI-11, PBI-15, PBI-32, PBI-39 | S'entraîner ; Aujourd'hui → « Ensuite » |
| B5 | Comprendre (pas seulement mémoriser) | PBI-08, PBI-10, PBI-19, PBI-21, PBI-23, PBI-31, PBI-36 | Réviser (Fiches, Scrum Guide, Flashcards, Carnet) |
| B6 | Savoir objectivement quand je suis prêt | PBI-12, PBI-20, PBI-28, PBI-46 | Aujourd'hui → « Prêt pour l'examen » ; Progression |
| B7 | Avoir envie de travailler chaque jour | PBI-22, PBI-24, PBI-46 | Aujourd'hui → « Séance du jour » et série |
| B8 | M'y retrouver facilement (exprimé à la Review du 30/11) | PBI-43, PBI-44, PBI-45, PBI-47 | Toute l'application |
| B9 | Pouvoir expliquer en entretien comment le produit a été construit | PBI-48, PBI-49 | `docs/`, `BACKLOG.md` |

---

## Éléments terminés — Sprint 1 (Increment 1)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-01 | En tant qu'utilisateur, je veux installer l'application sur mon bureau et l'épingler à la barre des tâches pour la lancer en un clic | Installation | 3 | ✅ Done |
| PBI-02 | En tant qu'utilisateur, je veux me connecter avec mon compte Google pour retrouver mes données sur mes deux ordinateurs | Synchro | 3 | ✅ Done |
| PBI-03 | En tant qu'utilisateur, je veux reprendre sur mon portable un challenge commencé sur mon PC principal, à la même question et avec mes réponses | Synchro | 8 | ✅ Done |
| PBI-04 | En tant qu'utilisateur, je veux passer un examen blanc de 80 questions en 60 minutes pour m'habituer aux conditions réelles | Examen | 8 | ✅ Done |
| PBI-05 | En tant qu'utilisateur, je veux marquer des questions pendant l'examen et y revenir avant de terminer | Examen | 2 | ✅ Done |
| PBI-06 | En tant qu'utilisateur, je veux voir mon score, le verdict (seuil 85 %), mes résultats par thème et la correction détaillée | Examen | 5 | ✅ Done |
| PBI-07 | En tant qu'utilisateur, je veux m'entraîner sur un thème avec la correction et l'explication après chaque réponse | Entraînement | 5 | ✅ Done |
| PBI-08 | En tant qu'utilisateur, je veux lire chaque question en anglais avec la traduction française, et changer de langue à tout moment | Contenu | 3 | ✅ Done |
| PBI-09 | En tant qu'utilisateur, je veux une banque de 90 questions originales couvrant les 9 thèmes du PSPO I | Contenu | 13 | ✅ Done |
| PBI-10 | En tant qu'utilisateur, je veux des fiches de cours par thème (points clés, pièges, vocabulaire) | Fiches | 5 | ✅ Done |
| PBI-11 | En tant qu'utilisateur, je veux revoir mes erreurs selon un système de répétition espacée | Progression | 5 | ✅ Done |
| PBI-12 | En tant qu'utilisateur, je veux voir ma progression par thème, mon historique et un indicateur « prêt / pas prêt » | Progression | 5 | ✅ Done |
| PBI-13 | En tant qu'utilisateur, je veux utiliser l'application hors-ligne | Installation | 2 | ✅ Done |
| PBI-14 | En tant qu'utilisateur, je veux pouvoir utiliser l'application sans compte (mode local) | Synchro | 2 | ✅ Done |

**Total Sprint 1 : 69 points**

---

## Éléments terminés — Sprint 2 (Increment 2 — Refonte Jeu & apple-design)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-27 | Refonte gamifiée + design `apple-design` (Emil Kowalski) : QG joueur avec anneaux Apple Fitness, XP & 9 niveaux, série quotidienne, combos x2.5, Carte des 9 Royaumes (étoiles), 10 trophées, sons tactiles Web Audio, matériaux translucides, `prefers-reduced-motion` & `prefers-contrast` | UX / Jeu | 8 | ✅ Done — *remplacé par PBI-46 le 30/11* |
| PBI-17 | Lors de la première connexion Google, importer automatiquement la progression faite en mode local | Synchro | 3 | ✅ Done |
| PBI-18 | Sprint Express (Examen rapide) : 20 questions en 15 minutes | Examen | 2 | ✅ Done |
| PBI-20 | Graphique SVG d'évolution des scores d'examen dans le temps (repères 85 % et 90 %) | Progression | 3 | ✅ Done |
| PBI-21 | Flashcards 3D interactives de vocabulaire anglais Scrum EN/FR (+10 XP par terme) | Fiches | 3 | ✅ Done |
| PBI-25 | Export / import de la progression au format JSON | Synchro | 2 | ✅ Done |
| PBI-26 | Thème clair / sombre / système forcé depuis les réglages | UX | 1 | ✅ Done |

**Total Sprint 2 : 22 points**

---

## Éléments terminés — Sprint 3 (Increment 3 — Banque 180 questions & Qualité)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-15 | Enrichir la banque à **180 questions** originales bilingues EN/FR (20 par thème), dont 30+ mises en situation « que doit faire le PO ? », + tirage équilibré par thème en examen blanc et Sprint Express | Contenu | 13 | ✅ Done |
| PBI-16 | Tests automatisés (`npm test`) du moteur de quiz et de gamification : notation, répétition espacée Leitner, tirage équilibré, XP, combos, séries | Qualité | 3 | ✅ Done |

**Total Sprint 3 : 16 points**

---

## Éléments terminés — Sprint 4 (Increment 4 — Guide hors-ligne, Plan d'étude, Favoris & Rappels)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-19 | Scrum Guide 2020 intégré (EN/FR), consultable hors-ligne, avec recherche instantanée et filtres par catégorie (CC BY-SA 4.0) | Fiches | 5 | ✅ Done |
| PBI-22 | Plan de révision jusqu'à la date d'examen saisie : compte à rebours J-X, quota journalier dynamique et bouton « Quête du jour » | Progression | 5 | ✅ Done |
| PBI-23 | Notes personnelles et favoris (★) sur chaque question, avec mode « Mes favoris » dans l'Arène | Entraînement | 3 | ✅ Done |
| PBI-24 | Rappel quotidien de révision par notification navigateur / Windows PWA avec heure configurable et bouton de test | Progression | 5 | ✅ Done |

**Total Sprint 4 : 18 points**

---

## Éléments terminés — Sprint 5 (Increment 5 — Vrai Dashboard Analytique)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-28 | Vrai Dashboard Bento `apple-design` : 4 cartes KPI (Indice Prêt PSPO I, Précision + tendance, Temps & Rythme s/question vs 45 s, Banque/Série), courbe Area+Line filtrable, Radar interactif des 9 Royaumes, Heatmap d'activité 12 semaines, Pipeline Leitner 180 questions, Coach points faibles et historique filtrable | Progression / UX | 8 | ✅ Done |

**Total Sprint 5 : 8 points**

---

## Éléments terminés — Sprint 6 (Increment 6 — Mode Survie 3 Vies, Missions du jour & Confetti)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-29 | Mode Arcade **Survie · 3 Vies (❤️❤️❤️)** : questions enchaînées sur les 180, perte de cœur sur erreur avec explication, sauvegarde du meilleur record (`bestSurvival`) et trophée « Survivant Scrum » (15+) | Jeu / Entraînement | 5 | ✅ Done |
| PBI-30 | **3 Missions Quotidiennes** sur le QG + célébration **Confetti Canvas 2D** fluide sur les victoires (respecte `prefers-reduced-motion`) | UX / Jeu | 3 | ✅ Done — *missions remplacées par la séance du jour (PBI-46)* |

**Total Sprint 6 : 8 points**

---

## Éléments terminés — Sprint 7 (Increment 7 — Anglais d'abord & Pack Pièges Scrum.org)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-31 | Mode **« Anglais d'abord, traduction FR au clic / touche T »** (`en-hint`) : affiche la question et les options en anglais seul pour muscler la lecture d'examen, avec bouton 🌐 FR et raccourci clavier `T` réinitialisé à chaque question | Pédagogie / UX | 3 | ✅ Done |
| PBI-32 | Pack **« Pièges & Nuances Scrum.org »** : 27 nouvelles questions difficiles (3 par thème → **207 questions / 23 par thème**) + bouton d'accès direct « ⚠️ Pièges d'examen (27 q) » dans l'Arène | Contenu | 5 | ✅ Done |

**Total Sprint 7 : 8 points**

---

## Éléments terminés — Sprint 8 (Increment 8 — Prêt pour l'Examen & Installation Bureau)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-33 | Bouton **« ⬇ Installer »** natif PWA dans la barre supérieure (`beforeinstallprompt`) pour épingler PSPO Coach en 1 clic sur Windows | Installation | 2 | ✅ Done |
| PBI-34 | **Mode Examen Officiel Strict (Anglais seul)** au lancement + passerelle directe vers les évaluations gratuites **Scrum.org (Product Owner Open & Scrum Open)** | Examen | 2 | ✅ Done |
| PBI-35 | Indicateur de **rythme par question (`s/question`)** sur l'écran de résultats + raccourci direct vers le Dashboard | Progression | 1 | ✅ Done |

**Total Sprint 8 : 5 points**

---

## Éléments terminés — Sprint 9 (Increment 9 — Carnet d'Étude & Mode Blitz 3 min)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-36 | **Carnet d'étude & Recherche globale** (`/notebook`) : parcourir et rechercher dans les 207 questions, filtrer par Favoris (★), Notes perso (📝), À revoir (✕) ou Pièges (⚠️), et rejouer la sélection en 1 clic | Entraînement / Fiches | 5 | ✅ Done |
| PBI-37 | **Mode Arcade Blitz 3 min (Contre-la-Montre)** : 180 secondes pour enchaîner un maximum de bonnes réponses, record personnel (`bestBlitz`) et trophée « ⏱️ Éclair du Backlog » (10+) | Jeu / Examen | 3 | ✅ Done |

**Total Sprint 9 : 8 points**

---

## Éléments terminés — Sprint 10 (Increment 10 — Performance & Défi Sur-Mesure)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-38 | **Performance & Code Splitting** : lazy-loading des pages (`React.lazy` + `Suspense`) et découpage des bundles (`vendor-firebase`, `vendor-react`, `data-questions`) + couleurs PWA `apple-design` | Qualité / Perf | 3 | ✅ Done |
| PBI-39 | **Défi Sur-Mesure (Multi-thèmes)** dans l'Arène : sélection multiple de royaumes + option « Prioriser les questions jamais vues ou non maîtrisées » | Entraînement | 3 | ✅ Done |

**Total Sprint 10 : 6 points**

---

## Éléments terminés — Sprint 11 (Increment 11 — Migration complète vers Supabase)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-40 | **Migration complète Firebase → Supabase** : SDK `@supabase/supabase-js`, schéma SQL PostgreSQL + RLS + Realtime (`supabase/schema.sql`), Auth E-mail/Mot de passe + Google, import auto des données locales (PBI-17), suppression de Firebase | Synchro / Infra | 8 | ✅ Done |

**Total Sprint 11 : 8 points**

---

## Éléments terminés — Sprint 12 (Increment 12 — Déploiement Production & Correctifs FR / Synchro)

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-41 | **Déploiement production Netlify + Supabase Cloud** (`https://pspo-coach-hugo.netlify.app`), projet Supabase `pspo-coach` (Paris, RLS + Realtime, 0 alerte sécurité) et mise à jour immédiate PWA (`skipWaiting` / `clientsClaim`) | Installation / Infra | 5 | ✅ Done |
| PBI-42 | **Correctif boucle `saveActive` + sélecteur direct `FR \| EN+FR \| EN(T) \| EN`** en session, bouton `🌐` dans la barre QG, traduction Carnet/Scrum Guide et inversion `EN → FR / FR → EN` dans les Flashcards | Qualité / UX | 3 | ✅ Done |

**Total Sprint 12 : 8 points**

---

## Sprint 13 — Recentrage (en cours, du 30/11 au 07/12/2026)

**Sprint Goal :** *Rendre l'application simple à utiliser au quotidien, et faire du jeu un moteur de préparation réelle à l'examen.*

| ID | Élément (user story) | Epic | Taille | Statut |
|---|---|---|---|---|
| PBI-43 | En tant qu'utilisateur, je veux 5 sections claires (et une barre d'onglets sur petit écran) pour savoir toujours où je suis | UX | 3 | ✅ Développé, à valider en Review |
| PBI-44 | En tant qu'utilisateur, je veux un accueil en 3 blocs (Reprendre, Séance du jour, Prêt pour l'examen) pour savoir quoi faire en 2 secondes | UX | 3 | ✅ Développé, à valider en Review |
| PBI-45 | En tant qu'utilisateur, je veux 3 modes principaux et des défis secondaires pour ne pas hésiter entre 7 modes | Entraînement | 2 | ✅ Développé, à valider en Review |
| PBI-46 | En tant qu'utilisateur, je veux une motivation qui mesure ma préparation réelle (Indice de préparation, série de séances, jalons, prochaine action conseillée) plutôt que des XP | Motivation | 8 | ✅ Développé, à valider en Review |
| PBI-47 | En tant qu'utilisateur, je veux une interface sobre au style Apple (mots simples, icônes, retour immédiat, accessibilité) | UX | 5 | ✅ Développé, à valider en Review |
| PBI-48 | En tant que futur PO, je veux une documentation Scrum exacte et à jour (chronologie honnête, Supabase/Netlify, traçabilité besoins → backlog) | Documentation | 3 | ✅ Développé, à valider en Review |

**Total Sprint 13 : 24 points.** Détail : [docs/sprints/sprint-13.md](docs/sprints/sprint-13.md).

### Critères d'acceptation — PBI-46 (motivation utile)
- L'**Indice de préparation** (0 à 100) = 20 % questions vues + 40 % questions maîtrisées + 40 % moyenne des 3 derniers examens chronométrés.
- Le palier « Prêt pour l'examen » n'est atteint **que** si les 3 derniers examens blancs sont à 90 % ou plus (Product Goal).
- La **série** compte les jours où la séance du jour est terminée (pas les jours où l'on a répondu à une seule question).
- La **prochaine action** conseillée dépend des données : thème le plus faible, puis examen rapide, puis examen blanc.
- Plus aucun XP, combo, trophée ou mission affichés.

---

## Éléments à venir (Backlog émergent)

> **184 points** livrés du 27 au 29/11 (PBI-01 à PBI-42), puis **24 points** au Sprint 13. Application en production sur https://pspo-coach-hugo.netlify.app (Netlify + Supabase).
>
> **Note de chronologie :** les « Sprints » 2 à 12 ont été réalisés le 29/11 en une seule journée par un assistant IA (Gemini), sans Sprint Review du Product Owner. Ce sont en réalité des **incréments successifs** et non des Sprints d'une semaine. La Sprint Review du 30/11 a montré le coût de cette absence d'inspection : un produit riche mais confus. Depuis le Sprint 13, chaque Sprint se termine par une Sprint Review du PO.

| Ordre | ID | Élément | Epic | Taille | Notes |
|---|---|---|---|---|---|
| ✅ | PBI-49 | Projet sous Git, dépôt GitHub `zonesecreteh-cmyk/pspo-coach` (privé), CI GitHub Actions (DoD : types, tests, questions, build) + déploiement Netlify | Documentation | 1 | Fait le 30/11. Le dépôt sera rendu public pour le portfolio sur décision du PO |
| 2 | PBI-50 | Mesurer l'usage réel pendant 2 semaines (séances terminées, série, évolution de l'indice) avant d'ajouter des fonctionnalités | Valeur | 2 | Vérifier que la nouvelle motivation fonctionne (outcome) |
| 3 | PBI-51 | Questions de mise en situation longues (3-4 phrases de contexte), comme à l'examen réel | Contenu | 8 | |
| 4 | PBI-52 | Après une erreur, proposer la fiche du thème concernée | Pédagogie | 2 | |

