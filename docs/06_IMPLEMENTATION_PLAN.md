# 06 — IMPLEMENTATION PLAN — roadmap, sprints, critères, cérémonies

## 1. Organisation Scrum

| Responsabilité | Qui | Ce que cela recouvre ici |
|---|---|---|
| Product Owner | Vous | Vision, Product Goal, ordre du backlog, arbitrages, Sprint Review |
| Developers | Claude (assistant IA), avec vous | Estimation, plan du Sprint, code, contenu, respect de la DoD |
| Scrum Master | Vous (rôle partagé, projet solo) | Respect du cadre, timeboxes, rétrospective |

**Durée des Sprints :** 1 semaine (fixe).

## 2. Roadmap (prévision, revue à chaque Sprint Review)

| Sprint | Sprint Goal | Statut |
|---|---|---|
| Sprint 0 (27/11) | Cadrer le produit : vision, choix techniques, premier backlog | ✅ Terminé |
| Sprint 1 (27/11) | Pouvoir s'entraîner sur les deux ordinateurs en reprenant n'importe quel challenge | ✅ Livré |
| Incréments 2 à 12 (29/11) | Banque de 207 questions, Scrum Guide, plan de révision, gamification, Supabase, mise en ligne Netlify | ✅ Livrés **sans Sprint Review** (voir [chronologie](sprints/README.md)) |
| **Sprint 13** (30/11 → 07/12) | Rendre l'application simple au quotidien et faire du jeu un moteur de préparation réelle | En cours |
| Sprint 14 | Mesurer l'usage réel (séances, série, indice) avant d'ajouter quoi que ce soit | Prévu |
| Sprint 15 | Mises en situation longues comme à l'examen | Prévu |

> Une roadmap est une **prévision**, pas un engagement. On l'ajuste selon ce qui a été observé.

## 3. Critères pour démarrer une story

> Le Scrum Guide n'impose pas de « Definition of Ready ». Ces critères sont une pratique complémentaire légère, pas une étape de validation.

Une story peut entrer dans un Sprint quand :
- [ ] elle est rédigée sous forme « En tant que… je veux… pour… »
- [ ] ses critères d'acceptation sont écrits
- [ ] elle a été dimensionnée par les Developers
- [ ] elle peut être terminée en un Sprint (sinon, la découper)
- [ ] ses dépendances sont connues

## 4. Critères pour terminer une story : Definition of Done

La DoD est l'engagement de l'Increment. Un élément non conforme n'est ni livré ni présenté : il retourne dans le backlog.

### Code et qualité
- [ ] `npm run typecheck` sans erreur
- [ ] `npm run build` réussi
- [ ] `npm test` : tous les tests passent
- [ ] Aucune erreur dans la console du navigateur
- [ ] Tous les critères d'acceptation vérifiés

### Contenu pédagogique
- [ ] `npm run check:questions` réussi
- [ ] Questions originales (aucune copie de l'examen officiel)
- [ ] Conformes au Scrum Guide 2020, source citée
- [ ] Énoncé, options et explication en anglais et en français
- [ ] Nombre de réponses attendues indiqué pour les choix multiples

### Expérience utilisateur
- [ ] Utilisable au clavier et à la souris
- [ ] Lisible en mode clair et sombre
- [ ] Affichage correct dès 360 px de large

### Synchronisation et données
- [ ] Données enregistrées via `src/lib/store.tsx`
- [ ] Partie reprise sur l'autre PC
- [ ] Fonctionne hors-ligne, synchronise au retour du réseau
- [ ] Accès limité au propriétaire (RLS Supabase)

### Design (depuis le Sprint 13)
- [ ] Respecte [04_FRONTEND_GUIDELINES.md](04_FRONTEND_GUIDELINES.md) : mots simples, aucune emoji, une action principale par écran
- [ ] Vérifié en mode clair, en mode sombre et sur petit écran
- [ ] Relié à un besoin de la table « Besoins → backlog »

### Livraison
- [ ] Déployé sur Netlify
- [ ] Mise à jour visible sur les deux ordinateurs
- [ ] Documentation à jour (README, BACKLOG, bilan de Sprint)

La DoD est revue à chaque rétrospective. Elle peut devenir plus exigeante, jamais moins. Ajouts : tests automatisés (PBI-16), critères de design (Sprint 13).

## 5. Cérémonies (événements Scrum), adaptées à un Sprint d'une semaine

| Événement | Quand | Timebox | Sortie |
|---|---|---|---|
| Sprint Planning | Jeudi, début du Sprint | 1 h | Sprint Goal + éléments sélectionnés + plan, dans `docs/sprints/sprint-XX.md` |
| Daily Scrum | Chaque jour de travail | 15 min | Plan du Sprint ajusté |
| Product Backlog refinement | En continu | — | Stories découpées, critères d'acceptation, tailles |
| Sprint Review | Jeudi suivant, fin du Sprint | 1 h | Increment inspecté, backlog ajusté, décisions datées dans BACKLOG.md |
| Sprint Retrospective | Juste après la Review | 45 min | Une ou deux améliorations, éventuellement ajoutées à la DoD |

Timeboxes proportionnelles au Sprint d'un mois du Scrum Guide (8 h / 4 h / 3 h) : pour une semaine, environ 2 h / 1 h / 45 min au maximum.
