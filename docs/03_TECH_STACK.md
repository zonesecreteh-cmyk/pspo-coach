# 03 — TECH STACK — choix techniques et comparaisons

*Mis à jour le 30/11/2026. Les décisions sont datées dans [BACKLOG.md](../BACKLOG.md).*

## 1. Type d'application : comment l'avoir sur le bureau ?

| Option | Avantages | Inconvénients | Décision |
|---|---|---|---|
| **PWA (application web installable)** | Icône sur le bureau et dans la barre des tâches, fenêtre dédiée ; mises à jour automatiques sur les deux PC ; une seule base de code | Nécessite Edge ou Chrome | ✅ **Retenue** (27/11) |
| Electron (.exe) | Vraie application Windows | ~150 Mo ; réinstallation sur chaque PC à chaque version | ❌ |
| Tauri | Léger | Outils Rust à installer ; même problème de mises à jour | ❌ |

## 2. Synchronisation : comment partager la progression entre deux PC ?

| Option | Avantages | Inconvénients | Décision |
|---|---|---|---|
| Firebase (Firestore + Auth Google) | Temps réel, cache hors-ligne intégré | 79 paquets ; règles moins lisibles que du SQL | Retenue le 27/11, **remplacée** le 29/11 |
| **Supabase (PostgreSQL + Auth + Realtime)** | Schéma SQL lisible (`supabase/schema.sql`) ; sécurité par lignes (RLS) ; connexion e-mail sans configuration Google obligatoire ; temps réel ; offre gratuite | Cache hors-ligne à gérer soi-même (fait dans `store.tsx`) | ✅ **Retenue** (29/11, confirmée le 30/11) |
| Fichier dans OneDrive / Google Drive | Aucun compte supplémentaire | Conflits si les deux PC sont ouverts ; pas de temps réel | ❌ |

## 3. Hébergement

| Option | Décision |
|---|---|
| **Netlify** (`netlify.toml`, redirection vers `index.html`) | ✅ **En production** : https://pspo-coach-hugo.netlify.app |
| Vercel | Non utilisé : aucune configuration Vercel dans le projet |
| Firebase Hosting | Abandonné avec Firebase |

## 4. Stack actuelle

| Couche | Technologie | Pourquoi |
|---|---|---|
| Interface | React 18 + TypeScript (strict) | Composants réutilisables, typage qui évite les erreurs |
| Outil de build | Vite 6, découpage du code par page | Démarrage rapide de l'application installée |
| Navigation | React Router (HashRouter) | Fonctionne sur tout hébergement statique |
| PWA | vite-plugin-pwa (Workbox) | Installation, hors-ligne, mise à jour immédiate |
| Données | Supabase JS : tables `pspo_state` et `pspo_attempts` | Synchronisation temps réel entre les deux PC |
| Authentification | Supabase Auth (e-mail / mot de passe, Google en option) | Même compte sur les deux PC |
| Style | CSS natif avec variables (design system dans `src/styles.css`) | Aucune dépendance, thème clair/sombre |
| Icônes | Composant SVG maison (`src/components/Icon.tsx`) | Sobre, léger, cohérent ; aucun emoji |
| Sons | Web Audio API (`src/lib/sound.ts`), désactivables | Retour à la bonne réponse, à l'erreur, à l'examen réussi |

## 5. Coût

| Service | Offre gratuite | Usage estimé |
|---|---|---|
| Supabase | Offre Free (base PostgreSQL de 500 Mo) | 1 utilisateur, quelques Ko |
| Netlify | Offre gratuite | < 1 Mo par visite |

Coût prévu : **0 €**.

## 6. Outillage qualité (Definition of Done)

| Commande | Rôle |
|---|---|
| `npm run typecheck` | Vérification TypeScript |
| `npm test` | 14 tests du moteur (notation, répétition espacée, tirage équilibré, motivation) |
| `npm run check:questions` | Cohérence des 207 questions |
| `npm run build` | Version de production |
