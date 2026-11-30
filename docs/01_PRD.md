# 01 — PRD (Product Requirements Document) — PSPO Coach

| | |
|---|---|
| Product Owner | Vous |
| Version | 1.1 — 30/11/2026 |
| Statut | En production (Netlify + Supabase) · Sprint 13 « Recentrage » en cours |

## 1. Vision

> **Pour** une personne qui prépare la certification Professional Scrum Product Owner I (PSPO I),
> **qui** a besoin de s'entraîner régulièrement, sur plusieurs ordinateurs, dans des conditions proches de l'examen,
> **PSPO Coach** est une application de bureau
> **qui** réunit examens blancs chronométrés, entraînement par thème, fiches de cours et suivi de progression,
> **contrairement aux** quiz en ligne éparpillés et non synchronisés,
> **notre produit** reprend chaque challenge là où on l'a laissé, sur n'importe quel ordinateur, et montre objectivement quand on est prêt à passer l'examen.

## 2. Problème

| Constat | Conséquence |
|---|---|
| L'examen est en anglais, avec 80 questions en 60 minutes et 85 % requis | Échouer coûte environ 200 USD et fait perdre du temps |
| Les quiz gratuits sont dispersés, parfois basés sur d'anciennes versions du Scrum Guide | On apprend des réponses fausses (7 ± 2, 10 % de refinement…) |
| L'utilisateur travaille sur deux ordinateurs | La progression est perdue ou dupliquée d'un poste à l'autre |
| Il est difficile de savoir quand on est prêt | Inscription trop tôt (échec) ou trop tard (perte de motivation) |

## 3. Persona

**Le futur Product Owner (utilisateur unique)**
- Objectif : obtenir le PSPO I pour évoluer vers un poste de Product Owner
- Équipement : un PC fixe principal et un ordinateur portable (Windows)
- Habitudes : sessions de 10 à 60 minutes, parfois commencées sur un poste et terminées sur l'autre
- Langue : francophone, à l'aise pour lire l'anglais avec un appui en français

## 4. Product Goal et objectifs

**Product Goal :** réussir la certification PSPO I du premier coup, avec au moins 90 % à trois examens blancs consécutifs avant l'inscription.

### KPI (outcomes, inspirés de l'Evidence-Based Management)

| Domaine EBM | Indicateur | Cible |
|---|---|---|
| Current Value | **Indice de préparation** (affiché dans l'application) | Palier « Prêt pour l'examen » |
| Current Value | Moyenne des 3 derniers examens blancs | ≥ 90 % |
| Current Value | Jours avec la séance du jour terminée (série) | 5 jours sur 7 |
| Current Value | Thèmes avec au moins 80 % des questions maîtrisées | 9/9 |
| Unrealized Value | Questions de la banque jamais vues | 0 |
| Time to Market | Délai entre une idée d'amélioration et sa mise en ligne | < 1 Sprint |
| Résultat final | Certification obtenue | Oui, au premier essai |

## 5. Périmètre

### Dans le périmètre (MVP — Sprint 1)
*Périmètre initial du 27/11. Il a ensuite été élargi (incréments 2 à 12), puis recentré le 30/11 : voir § 8.*

- Application installable sur le bureau et épinglable à la barre des tâches (PWA)
- Connexion Google et synchronisation entre les deux ordinateurs, y compris d'un challenge en cours
- Examen blanc (80 questions, 60 min, seuil 85 %)
- Entraînement par thème avec correction immédiate
- Fiches de cours par thème
- Tableau de progression, historique, révision des erreurs par répétition espacée
- Questions bilingues anglais / français
- Fonctionnement hors-ligne

### Hors périmètre
- Autres certifications (PSM, PSPO II…)
- Application mobile native
- Plusieurs utilisateurs, classement, partage

## 6. Exigences non fonctionnelles

| Exigence | Critère |
|---|---|
| Synchronisation | Un challenge repris sur l'autre PC retrouve la question, les réponses et le temps |
| Hors-ligne | Toutes les fonctions marchent sans réseau ; synchro au retour du réseau |
| Sécurité | Chacun n'accède qu'à ses propres données (règles Firestore) |
| Coût | 0 € (offres gratuites Supabase et Netlify) |
| Contenu | Questions originales, conformes au Scrum Guide 2020, sources citées |

## 7. Risques

| Risque | Probabilité | Impact | Réponse |
|---|---|---|---|
| Questions inexactes ou issues d'anciennes versions du guide | Moyenne | Élevé | Référence au Scrum Guide 2020 pour chaque question, contrôle dans la DoD |
| Banque trop petite : on mémorise les réponses au lieu de comprendre | Élevée | Élevé | Enrichissement en tête du backlog (PBI-15) |
| Conflit si les deux PC modifient le même challenge en même temps | Faible | Moyen | La modification la plus récente l'emporte ; le chrono ne tourne que sur la fenêtre visible |
| Dépendance à Supabase | Faible | Moyen | Mode local de secours ; export / import en fichier (PBI-25) |
| **Accumulation de fonctionnalités sans inspection** (constaté le 30/11) | Élevée | Élevé | Sprint Review du PO à chaque Sprint ; tout élément relié à un besoin (BACKLOG) |
| Motivation par le volume (XP) au lieu de la préparation | Moyenne | Moyen | Remplacée par l'Indice de préparation (PBI-46) |
| Questions trop proches de l'examen officiel (droits d'auteur) | Faible | Élevé | Rédaction originale uniquement |
| Démotivation | Moyenne | Élevé | Indicateur « prêt », révision quotidienne courte |

## 8. Évolution du périmètre (Sprint Review du 30/11)

| Gardé et mis en avant | Gardé mais secondaire | Retiré |
|---|---|---|
| Séance du jour, examens (blanc et rapide), entraînement par thème, révision (fiches, Scrum Guide, flashcards, carnet), progression | Défis Survie et Blitz, séance sur mesure, pièges, favoris | XP et niveaux, combos, trophées, missions du jour, carte des « Royaumes », radar et carte de chaleur du tableau de bord |

Règle adoptée : **une fonctionnalité qui ne rapproche pas du Product Goal n'a pas sa place au premier niveau.**
