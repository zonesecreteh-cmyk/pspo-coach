# Guide d'installation — Supabase + PWA sur vos deux ordinateurs

Durée totale : **~5 minutes** la première fois (100 % gratuit sur le tier Free de Supabase).

## Étape 1 — Créer le projet Supabase (2 min)

1. Allez sur **https://supabase.com/dashboard** et cliquez sur **New project**.
2. Nom : `pspo-coach` · Région : `West EU (Paris / Frankfurt)` · Choisissez un mot de passe de base de données → **Create new project**.

## Étape 2 — Créer les tables, la sécurité RLS et le Realtime (30 secondes)

1. Dans le menu de gauche de Supabase, ouvrez **SQL Editor** → **New query**.
2. Copiez-collez tout le contenu du fichier **`supabase/schema.sql`** de ce projet, puis cliquez sur **Run**.
3. C'est prêt : les tables `pspo_state` et `pspo_attempts`, les règles de sécurité (RLS par utilisateur) et la synchro **Realtime** sont activées.

*(Optionnel : si vous voulez aussi la connexion Google en plus de l'e-mail/mot de passe, activez Google dans **Authentication > Providers > Google**).*

## Étape 3 — Brancher l'application sur Supabase

1. Dans Supabase : **Project Settings (⚙️) > API**.
2. Copiez le fichier `.env.example` en **`.env.local`** à la racine du projet et collez vos 2 valeurs :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

> La clé `anon` est publique par conception : la sécurité repose sur le Row Level Security (RLS) PostgreSQL défini dans `supabase/schema.sql`.

3. Relancez `npm run dev` (ou `npm run build` pour déployer sur Vercel / Netlify / Cloudflare Pages en ajoutant ces 2 mêmes variables d'environnement).

## Étape 4 — Installer en application Windows (PWA)

1. Ouvrez l'application dans **Microsoft Edge** ou **Google Chrome**.
2. Cliquez sur le bouton **`⬇ Installer`** dans la barre du haut (ou l'icône d'installation dans la barre d'adresse).
3. Épinglez **PSPO Coach** à la barre des tâches.

Connectez-vous avec le même compte sur vos deux PC : votre progression, vos notes et votre partie en cours se synchronisent.

## Mettre à jour la version en ligne

Le code est sur GitHub : **https://github.com/zonesecreteh-cmyk/pspo-coach**.

À chaque `git push` sur `main`, le workflow [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) :
1. vérifie la Definition of Done (TypeScript, tests, banque de questions, build) ;
2. publie le site sur Netlify (https://pspo-coach-hugo.netlify.app).

Secrets du dépôt utilisés (GitHub > Settings > Secrets and variables > Actions) : `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `NETLIFY_SITE_ID`, `NETLIFY_AUTH_TOKEN`. Si `NETLIFY_AUTH_TOKEN` manque, les vérifications tournent quand même, mais la publication est sautée.

Publication manuelle de secours :

```bash
npm install -g netlify-cli
netlify login
npm run build
netlify deploy --prod --dir=dist
```

Les applications installées sur les deux PC se mettent à jour automatiquement au lancement suivant.
