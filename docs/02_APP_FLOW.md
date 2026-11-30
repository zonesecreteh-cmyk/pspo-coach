# 02 — APP FLOW — parcours utilisateur, écrans, synchronisation

*Mis à jour le 30/11/2026 (Sprint 13 — Recentrage).*

## 1. Parcours principal

```
Lancement (icône dans la barre des tâches)
   │
   ├─ Pas connecté ─► Connexion : e-mail ou Google ─► (ou « Continuer sans compte »)
   ▼
Aujourd'hui ───────────────────────────────────────────────────────────────┐
   │  1. Reprendre            (si une partie est en cours, sur n'importe quel PC)
   │  2. Séance du jour       ─► Session ─► Résultats ─► « Revoir mes erreurs »
   │       + 7 derniers jours (série)
   │       + Ensuite : une action conseillée
   │  3. Prêt pour l'examen   ─► Progression
   │
   ├─ S'entraîner  : 9 thèmes · tous mélangés · pièges · favoris · séance sur mesure · Défis (Survie, Blitz)
   ├─ Examens      : examen blanc (80 q / 60 min) · examen rapide (20 q / 15 min)
   ├─ Réviser      : Fiches · Scrum Guide · Flashcards · Carnet
   └─ Progression  : Indice de préparation · jalons · maîtrise par thème · scores · historique
                                                              Réglages : icône ⚙ en haut à droite
```

## 2. Écrans

| Section | Route | Rôle | Action principale |
|---|---|---|---|
| Aujourd'hui | `#/` | Dire quoi faire maintenant | Commencer / continuer la séance du jour |
| S'entraîner | `#/practice` | Travailler un thème, avec correction immédiate | Choisir un thème |
| Examens | `#/exam` | Conditions réelles, correction à la fin | Commencer l'examen blanc |
| Réviser | `#/revise` (+ `/lessons`, `/guide`, `/flashcards`, `/notebook`) | Le cours | Ouvrir une fiche |
| Progression | `#/progress` | Savoir où j'en suis | S'entraîner sur le thème le plus faible |
| Session | `#/session` | Répondre aux questions | Valider / Suivante |
| Résultats | `#/results/:id` | Score et correction | Revoir mes erreurs |
| Réglages | `#/settings` | Langue, date d'examen, rappel, sons, thème, sauvegarde, compte | — |

Sur petit écran, les 5 sections passent dans une **barre d'onglets en bas**, comme sur iPhone.

## 3. Les modes de session

| Mode | Où le lancer | Questions | Chrono | Correction |
|---|---|---|---|---|
| **Séance du jour** | Aujourd'hui | Révisions dues → jamais vues → fragiles (10 par défaut) | Temps écoulé | Après chaque réponse |
| **Entraînement** | S'entraîner | 10, 20 ou toutes, d'un ou plusieurs thèmes | Temps écoulé | Après chaque réponse |
| **Révision** | Résultats, Carnet, Pièges, Favoris | Une liste précise | Temps écoulé | Après chaque réponse |
| **Examen blanc** | Examens | 80, équilibrées sur les 9 thèmes | 60 min, fin automatique | À la fin |
| **Examen rapide** | Examens | 20, équilibrées | 15 min, fin automatique | À la fin |
| Défi Survie | S'entraîner → Défis | Toute la banque | — | Après chaque réponse ; fin à 3 erreurs |
| Défi Blitz | S'entraîner → Défis | Toute la banque | 3 min | Après chaque réponse |

Toutes les questions répondues comptent dans la séance du jour.

Raccourcis clavier en session : `1`–`4` répondre · `Entrée` valider / suivante · `←` `→` naviguer · `T` afficher la traduction.

## 4. Synchronisation entre les deux ordinateurs (Supabase)

```
PC principal                     Supabase                          Portable
────────────                     ────────                          ────────
Répond à la question 23 ─(0,8 s)─► pspo_state.active ─(temps réel)─► Aujourd'hui affiche
Pause / fenêtre cachée ─(immédiat)►  (questions, réponses,            « Reprendre — commencée
                                      index, temps, appareil)           sur PC Bureau »
                                                                        │
                                   pspo_state.active ◄─────────────── Reprendre : question 23
Termine ─────────────────────────► pspo_attempts + progress ───────► Historique, indice, série
                                    active = null
```

Règles :
1. Enregistrement après 0,8 s d'inactivité, et immédiatement si la fenêtre est cachée ou fermée.
2. Le temps est enregistré toutes les 15 s, et ne tourne que lorsque la fenêtre est visible.
3. Un appareil adopte l'état distant s'il vient d'un **autre** appareil et qu'il est **plus récent**.
4. Une seule partie en cours à la fois ; en commencer une autre demande confirmation.

## 5. Cas d'erreur

| Situation | Comportement |
|---|---|
| Pas de réseau | L'application fonctionne (cache local) ; synchronisation au retour du réseau |
| Supabase non configuré | Mode local automatique ; Réglages explique comment activer la synchronisation |
| Partie terminée sur l'autre PC pendant qu'elle est ouverte ici | « Aucune partie en cours — elle a peut-être été terminée sur l'autre ordinateur » |
| Fin du temps d'examen | Correction automatique ; les questions sans réponse comptent comme fausses |
| Terminer avec des questions sans réponse | Confirmation avec le nombre de questions restantes |
| Notifications refusées | Message dans Réglages ; le rappel reste désactivé |
