# 04 — FRONTEND GUIDELINES — design apple-design

*Réécrit le 30/11/2026 (Sprint 13). Référence : skill `apple-design` d'Emil Kowalski (licence MIT), inspiré des conférences WWDC « Designing Fluid Interfaces » et « Principles of Great Design ».*

## 1. Principes appliqués

| Principe Apple | Ce que ça veut dire ici |
|---|---|
| **Purpose** — décider ce qu'on ne construit pas | Pas de XP, combos, trophées, confettis à chaque clic. Chaque élément doit aider à réussir l'examen. |
| **Simplicity** (pas minimalisme) | Une seule action principale par écran. Le chemin courant d'abord, les options avancées un niveau plus bas (« Composer ma séance », « Défis »). |
| **Wayfinding** — où suis-je, où aller ? | 5 sections nommées d'après leur contenu ; sous-navigation commune dans « Réviser » ; bouton retour en haut à gauche. |
| **Familiarity** | Listes groupées comme dans les Réglages iOS, contrôle segmenté, interrupteurs, barre d'onglets en bas sur petit écran. |
| **Response** — tuer la latence | Retour visuel **à l'appui** (`:active` → `scale(0.97)` en 100 ms), jamais seulement au relâchement. |
| **Feedback utile** (causalité, harmonie, utilité) | Son et couleur uniquement pour : bonne réponse, erreur, examen réussi. Confettis réservés à un examen chronométré réussi. |
| **Delight** = le résultat du reste | Le plaisir vient de la série qui grandit et de l'Indice de préparation qui monte, pas d'animations ajoutées par-dessus. |

## 2. Vocabulaire

Des mots simples, jamais de jargon de jeu.

| ❌ Avant | ✅ Maintenant |
|---|---|
| QG | Aujourd'hui |
| Quêtes, Arène | S'entraîner |
| Boss Final, Sprint Express | Examen blanc, Examen rapide |
| Sauvetage | Révision |
| Royaumes, Monde 3 | Thèmes |
| Quête du jour, Missions | Séance du jour |
| XP, niveaux | Indice de préparation, paliers |
| Trophées | Jalons |

## 3. Couleurs (variables CSS dans `src/styles.css`)

| Rôle | Variable | Clair | Sombre |
|---|---|---|---|
| Fond | `--bg` | `#f5f5f7` | `#000000` |
| Surface (cartes) | `--surface` | `#ffffff` | `#1c1c1e` |
| Remplissage (contrôles) | `--fill`, `--fill-2` | gris 12 % / 8 % | gris 24 % / 16 % |
| Texte | `--ink` | `#1d1d1f` | `#f5f5f7` |
| Texte secondaire | `--ink-2` | `#6e6e73` | `#a1a1a6` |
| Accent (action, sélection) | `--accent` | `#0071e3` | `#0a84ff` |
| Juste | `--good` | `#248a3d` | `#30d158` |
| Faux | `--bad` | `#d70015` | `#ff453a` |
| Série, marquage | `--flame`, `--orange` | `#ff7a00` | `#ff9f0a` |

La couleur a toujours un sens : bleu = action, vert = juste ou validé, rouge = faux, orange = série et questions marquées. Jamais décorative.

## 4. Typographie

- Police système : SF Pro sur Mac, **Segoe UI Variable** sur Windows. Aucune police à télécharger, donc rien à charger hors-ligne.
- L'interlettrage dépend de la taille : titres resserrés (`-0.026em` sur h1), texte courant presque neutre.
- Interlignage : serré sur les titres (1,1), confortable sur le texte (1,5) et les questions (1,4).
- Hiérarchie par la graisse **et** la taille ; chiffres en `tabular-nums` (chrono, scores, compteurs).

## 5. Matériaux et profondeur

- Barre du haut, barre de session et barre d'onglets : **matériau translucide** (`backdrop-filter: saturate(180%) blur(20px)`), le contenu défile dessous.
- Cartes pleines à grands rayons (22 px) avec ombre très légère en clair, aucune en sombre.
- Pas de dégradés, pas de lueurs.

## 6. Composants

| Composant | Fichier / classe | Usage |
|---|---|---|
| Icône | `components/Icon.tsx` | 27 icônes SVG au trait de 1,75 px |
| Anneau | `components/Ring.tsx` | Séance du jour, Indice de préparation |
| Bouton | `.btn.primary` / `.tinted` / `.ghost` / `.plain` | Une seule action `primary` par zone |
| Liste groupée | `.list-card` + `.list-row` | Thèmes, fiches, derniers examens |
| Contrôle segmenté | `.segmented` | Nombre de questions, filtres, sous-navigation |
| Interrupteur | `input.switch` | Réglages, mode anglais seul |
| Option de réponse | `.option` (`QuestionView.tsx`) | Rond = choix unique, carré = choix multiple |
| Prochaine étape | `.next-step` | Recommandation unique (« Ensuite ») |
| Sous-navigation Réviser | `components/ReviseNav.tsx` | Fiches · Scrum Guide · Flashcards · Carnet |

## 7. Accessibilité

- `prefers-reduced-motion: reduce` : pas de mouvement ; la flashcard se retourne par **fondu** au lieu de pivoter.
- `prefers-reduced-transparency: reduce` : barres opaques.
- `prefers-contrast: more` : bordures visibles, barres opaques, texte secondaire plus foncé.
- Navigation complète au clavier, focus visible, rôles ARIA `radio` / `checkbox` sur les options.
- Thème clair / sombre / système dans les Réglages.
- Mise en page vérifiée sur petit écran (barre d'onglets en bas).
