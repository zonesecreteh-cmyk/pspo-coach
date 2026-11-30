import type { QType, Question, ThemeId } from '../types';

type Opt = [string, string];

function Q(
  id: string,
  theme: ThemeId,
  type: QType,
  en: string,
  fr: string,
  options: Opt[],
  correct: number[],
  expFr: string,
  expEn: string,
  ref?: string
): Question {
  return {
    id,
    theme,
    type,
    en,
    fr,
    options: options.map(([oen, ofr]) => ({ en: oen, fr: ofr })),
    correct,
    expFr,
    expEn,
    ref
  };
}

/**
 * Sprint 7 (PBI-32) — 27 questions « Pièges & Nuances Scrum.org » (3 par thème).
 * Cible les formulations subtiles de l'examen officiel : must vs should, accountable vs responsible,
 * DoD vs Acceptance Criteria, multi-équipes, EBM et anti-patterns du Product Owner.
 */
export const QUESTIONS_S7_TRAPS: Question[] = [
  // ── Théorie (trap-th-01..03) ──
  Q('trap-th-01', 'theory', 'single',
    'Which statement best distinguishes Scrum from a traditional process or methodology?',
    'Quelle affirmation distingue le mieux Scrum d’un processus ou d’une méthodologie traditionnelle ?',
    [
      ['Scrum is a lightweight, purposefully incomplete framework that acts as a container for other techniques and practices', 'Scrum est un cadre léger, volontairement incomplet, qui sert de conteneur à d’autres techniques et pratiques'],
      ['Scrum is a complete project management methodology with mandatory engineering rules', 'Scrum est une méthodologie complète de gestion de projet avec des règles d’ingénierie obligatoires'],
      ['Scrum eliminates the need for planning and documentation', 'Scrum supprime tout besoin de planification et de documentation'],
      ['Scrum only works for small software startups', 'Scrum ne fonctionne que pour les petites startups logicielles']
    ], [0],
    "Piège classique : Scrum n'est PAS une méthodologie ni un processus complet, c'est un cadre (framework) volontairement incomplet servant de conteneur.",
    'Scrum is not a complete methodology; it is a lightweight, purposefully incomplete framework acting as a container for other practices.',
    'Scrum Guide 2020 — Scrum Definition & End Note'),
  Q('trap-th-02', 'theory', 'single',
    'What is the relationship between Transparency, Inspection, and Adaptation?',
    'Quelle est la relation entre Transparence, Inspection et Adaptation ?',
    [
      ['Transparency enables inspection; inspection enables adaptation. Inspection without transparency is misleading and wasteful', "La transparence permet l'inspection ; l'inspection permet l'adaptation. L'inspection sans transparence est trompeuse et inutile"],
      ['Adaptation comes first, followed by inspection, then transparency', "L'adaptation vient en premier, suivie de l'inspection puis de la transparence"],
      ['They are independent pillars that can be applied separately', 'Ce sont des piliers indépendants pouvant être appliqués séparément'],
      ['Only Transparency applies to the Product Backlog', 'Seule la transparence s’applique au Product Backlog']
    ], [0],
    "L'enchaînement exact du Scrum Guide : Transparence → Inspection → Adaptation. Sans transparence, l'inspection est trompeuse ; sans adaptation, l'inspection est vaine.",
    'Transparency enables inspection; inspection enables adaptation. Inspection without transparency is misleading and wasteful.',
    'Scrum Guide 2020 — Scrum Theory'),
  Q('trap-th-03', 'theory', 'single',
    'A Scrum Team uses Scrum for 6 months but still hides unfinished work at the end of Sprints. Which statement is most accurate?',
    "Une Scrum Team utilise Scrum depuis 6 mois mais cache encore le travail non terminé en fin de Sprint. Quelle affirmation est la plus exacte ?",
    [
      ['Low transparency undermines inspection and adaptation, diminishing value and increasing risk', "Une faible transparence sape l'inspection et l'adaptation, diminuant la valeur et augmentant le risque"],
      ['This is acceptable as long as the Product Goal is still met eventually', "C'est acceptable tant que le Product Goal finit par être atteint"],
      ['The Scrum Master should penalize the Developers for unfinished work', 'Le Scrum Master doit sanctionner les Developers pour le travail non fini'],
      ['They should switch to longer 6-week Sprints to hide fewer items', 'Ils devraient passer à des Sprints de 6 semaines pour cacher moins d’éléments']
    ], [0],
    "Nuance d'examen : des artefacts peu transparents mènent à des décisions qui diminuent la valeur et augmentent le risque. Et la durée max d'un Sprint est 1 mois (jamais 6 semaines).",
    'Artifacts with low transparency lead to decisions that diminish value and increase risk.',
    'Scrum Guide 2020 — Transparency'),

  // ── Équipe (trap-tm-01..03) ──
  Q('trap-tm-01', 'team', 'single',
    'A Scrum Team has 9 people: 1 Product Owner, 1 Scrum Master, and 7 Developers. Management wants to add a "Project Manager" inside the Scrum Team to track deadlines. What does Scrum say?',
    "Une Scrum Team compte 9 personnes : 1 PO, 1 SM et 7 Developers. La direction veut ajouter un « Chef de projet » dans la Scrum Team pour suivre les délais. Que dit Scrum ?",
    [
      ['There is no Project Manager accountability in Scrum; all management responsibilities are already distributed across the PO, Developers, and Scrum Master', "Il n'existe pas de responsabilité de Chef de projet dans Scrum ; les responsabilités sont déjà réparties entre PO, Developers et Scrum Master"],
      ['It is allowed as long as the total team size stays at 10 or fewer', "C'est autorisé tant que l'équipe reste à 10 personnes ou moins"],
      ['A Project Manager is required whenever a fixed deadline exists', 'Un Chef de projet est requis dès qu’il existe une échéance fixe'],
      ['The Project Manager replaces the Scrum Master during release Sprints', 'Le Chef de projet remplace le Scrum Master lors des Sprints de release']
    ], [0],
    "Piège classique : il n'y a que 3 responsabilités dans une Scrum Team (PO, Scrum Master, Developers), jamais de chef de projet ou de sous-équipe.",
    'Scrum defines only three accountabilities (PO, Scrum Master, Developers) and no sub-teams or hierarchies.',
    'Scrum Guide 2020 — Scrum Team'),
  Q('trap-tm-02', 'team', 'multi',
    'Five Scrum Teams work on the same product. Which two statements MUST be true? (choose two)',
    'Cinq Scrum Teams travaillent sur le même produit. Quelles deux affirmations DOIVENT être vraies ? (choisissez-en deux)',
    [
      ['They share one Product Backlog and one Product Goal', 'Elles partagent un seul Product Backlog et un seul Product Goal'],
      ['They share one Product Owner and mutually comply with the same Definition of Done', 'Elles partagent un seul Product Owner et respectent la même Definition of Done'],
      ['They must all have the exact same Sprint length and start/end dates', 'Elles doivent toutes avoir exactement la même durée et dates de Sprint'],
      ['They must share one single Scrum Master', 'Elles doivent partager un seul Scrum Master']
    ], [0, 1],
    "Gros piège Scrum.org ! Un produit = 1 Product Backlog, 1 Product Goal, 1 PO, 1 DoD commune. En revanche, Scrum n'impose pas un seul Scrum Master ni obligatoirement des Sprints synchronisés (même si c'est souvent utile).",
    'Multiple teams on one product share one Product Backlog, one Product Goal, one PO, and one Definition of Done—not necessarily one Scrum Master.',
    'Scrum Guide 2020 — Scrum Team & Definition of Done'),
  Q('trap-tm-03', 'team', 'single',
    'Who is accountable for sizing work in the Product Backlog vs. ordering work in the Product Backlog?',
    "Qui est responsable du dimensionnement (sizing) vs. de l'ordonnancement (ordering) dans le Product Backlog ?",
    [
      ['Developers are accountable for sizing; the Product Owner is accountable for ordering', 'Les Developers sont responsables du sizing ; le Product Owner est responsable de l’ordonnancement'],
      ['The Product Owner is accountable for both sizing and ordering', 'Le Product Owner est responsable à la fois du sizing et de l’ordonnancement'],
      ['The Scrum Master facilitates and owns both', 'Le Scrum Master facilite et détient les deux'],
      ['Stakeholders order the backlog and the PO sizes it', 'Les parties prenantes ordonnent le backlog et le PO le dimensionne']
    ], [0],
    "Distinction clé : Developers = sizing ; Product Owner = ordering (le PO peut influencer le sizing en clarifiant les compromis).",
    'Developers who do the work are responsible for sizing; the Product Owner is accountable for ordering.',
    'Scrum Guide 2020 — Product Backlog'),

  // ── Product Owner (trap-po-01..03) ──
  Q('trap-po-01', 'po', 'single',
    'What is the crucial difference between delegating work and delegating accountability for a Product Owner?',
    'Quelle est la différence cruciale entre déléguer le travail et déléguer la responsabilité (accountability) pour un Product Owner ?',
    [
      ['The Product Owner may delegate Product Backlog tasks to others, but accountability ALWAYS remains with the Product Owner', 'Le Product Owner peut déléguer des tâches de gestion du Product Backlog à d’autres, mais la responsabilité (accountability) reste TOUJOURS celle du Product Owner'],
      ['Once delegated to a business analyst, accountability transfers to the analyst', 'Une fois déléguée à un analyste métier, la responsabilité lui est transférée'],
      ['The Product Owner cannot delegate any Product Backlog work', 'Le Product Owner ne peut déléguer aucune tâche du Product Backlog'],
      ['Accountability is shared equally with the Scrum Master when delegated', 'La responsabilité est partagée à parts égales avec le Scrum Master']
    ], [0],
    "Mot-clé d'examen en anglais : « Regardless, the Product Owner remains accountable ». On peut déléguer l'exécution, jamais l'accountability.",
    'The Product Owner may delegate the work to others, but regardless, the Product Owner remains accountable.',
    'Scrum Guide 2020 — Product Owner'),
  Q('trap-po-02', 'po', 'single',
    'Situation: A Sprint is cancelled by the Product Owner because the Sprint Goal became obsolete. What happens to completed and incomplete Product Backlog items?',
    "Mise en situation : un Sprint est annulé par le Product Owner car le Sprint Goal est devenu obsolète. Qu'advient-il des éléments terminés et non terminés ?",
    [
      ['Done items meeting the DoD can still be reviewed and accepted/released; incomplete items are re-estimated and returned to the Product Backlog', 'Les éléments Done respectant la DoD peuvent être revus/livrés ; les éléments incomplets retournent dans le Product Backlog pour être réévalués'],
      ['All work from the cancelled Sprint is permanently deleted', 'Tout le travail du Sprint annulé est supprimé définitivement'],
      ['Incomplete items are released anyway to avoid wasting effort', 'Les éléments incomplets sont livrés quand même pour éviter le gaspillage'],
      ['The team skips Sprint Planning and continues immediately', "L'équipe saute le Sprint Planning et continue immédiatement"]
    ], [0],
    "En cas d'annulation d'un Sprint, ce qui est déjà Done (conforme à la DoD) conserve sa valeur ; tout ce qui est incomplet retourne dans le Product Backlog.",
    'Completed Done work may still deliver value; incomplete work returns to the Product Backlog for re-ordering.',
    'Scrum Guide 2020 — The Sprint'),
  Q('trap-po-03', 'po', 'multi',
    'Which two behaviors are classic Product Owner anti-patterns? (choose two)',
    'Quels deux comportements sont des anti-patterns classiques du Product Owner ? (choisissez-en deux)',
    [
      ['Acting as a passive "order taker" who adds every stakeholder request without evaluating value', 'Agir comme un « preneur de commandes » passif ajoutant chaque demande sans évaluer la valeur'],
      ['Acting as a "proxy PO" who has no real authority and must wait for a committee to approve backlog order', 'Agir comme un « PO proxy » sans réelle autorité devant attendre un comité pour valider l’ordre du backlog'],
      ['Collaborating with Developers to clarify trade-offs during refinement', 'Collaborer avec les Developers pour clarifier les compromis en refinement'],
      ['Saying no to features that do not advance the Product Goal', 'Dire non aux fonctionnalités qui ne font pas avancer le Product Goal']
    ], [0, 1],
    "Le PO Proxy (sans autorité) et le PO Scribe / Order Taker (qui dit oui à tout) sont les deux grands anti-patterns testés au PSPO I.",
    'Proxy PO (no authority) and Order Taker/Scribe (never saying no) are classic Product Owner anti-patterns.',
    'PSPO I — Product Owner Accountability'),

  // ── Événements (trap-ev-01..03) ──
  Q('trap-ev-01', 'events', 'single',
    'Must the Daily Scrum always be structured around the three classic questions ("What did I do yesterday…")?',
    'Le Daily Scrum doit-il toujours être structuré autour des trois questions classiques (« Qu’ai-je fait hier… ») ?',
    [
      ['No; the Developers can select whatever structure and techniques they want, as long as it focuses on progress toward the Sprint Goal and produces an actionable plan', "Non ; les Developers choisissent la structure et les techniques qu'ils veulent, tant que cela porte sur le Sprint Goal et produit un plan actionnable"],
      ['Yes; the three questions are mandatory in the 2020 Scrum Guide', 'Oui ; les trois questions sont obligatoires dans le Scrum Guide 2020'],
      ['Only if the Scrum Master approves a different format', 'Seulement si le Scrum Master approuve un autre format'],
      ['Yes, unless the Product Owner changes them', 'Oui, sauf si le Product Owner les change']
    ], [0],
    "Piège de version 2017 vs 2020 ! Les 3 questions ont été retirées du Scrum Guide 2020 : les Developers choisissent librement leur format.",
    'The three questions were removed in the 2020 Scrum Guide; Developers choose whatever structure works best to focus on the Sprint Goal.',
    'Scrum Guide 2020 — Daily Scrum'),
  Q('trap-ev-02', 'events', 'single',
    'Does the Sprint Review serve as a formal "gate" required before releasing an Increment to production?',
    "La Sprint Review sert-elle de « barrière » (gate) obligatoire avant de livrer un Increment en production ?",
    [
      ['No; an Increment may be delivered to stakeholders prior to the end of the Sprint—the Sprint Review should never be considered a gate to releasing value', "Non ; un Increment peut être livré avant la fin du Sprint — la Sprint Review ne doit jamais être considérée comme une barrière à la livraison de valeur"],
      ['Yes; nothing may be released until stakeholders approve it at the Sprint Review', 'Oui ; rien ne peut être livré tant que les parties prenantes ne l’ont pas validé en Sprint Review'],
      ['Yes, except for critical security hotfixes', 'Oui, sauf pour les correctifs de sécurité critiques'],
      ['Only in organizations with a DevOps team', 'Uniquement dans les organisations disposant d’une équipe DevOps']
    ], [0],
    "Phrase quasi textuelle du Scrum Guide 2020 : « The Sprint Review should never be considered a gate to releasing value. »",
    'The Scrum Guide explicitly states: the Sprint Review should never be considered a gate to releasing value.',
    'Scrum Guide 2020 — Increment'),
  Q('trap-ev-03', 'events', 'single',
    'What is the maximum timebox for a Sprint Retrospective in a one-month Sprint?',
    "Quelle est la durée maximale d'une Sprint Retrospective pour un Sprint d'un mois ?",
    [
      ['3 hours', '3 heures'],
      ['4 hours', '4 heures'],
      ['2 hours', '2 heures'],
      ['1 hour', '1 heure']
    ], [0],
    "À connaître par cœur pour un Sprint d'1 mois : Planning = 8 h, Daily = 15 min, Review = 4 h, Retrospective = 3 h.",
    'For a one-month Sprint: Planning max 8h, Daily 15m, Review max 4h, Retrospective max 3h.',
    'Scrum Guide 2020 — Sprint Retrospective'),

  // ── Artefacts (trap-ar-01..03) ──
  Q('trap-ar-01', 'artifacts', 'single',
    'What is the difference between Acceptance Criteria and the Definition of Done (DoD)?',
    'Quelle est la différence entre les critères d’acceptation (Acceptance Criteria) et la Definition of Done (DoD) ?',
    [
      ['Acceptance Criteria are specific to an individual Product Backlog item; the Definition of Done is a shared quality standard applied to every Increment', "Les critères d'acceptation sont propres à un élément précis du Product Backlog ; la Definition of Done est un standard qualité commun à tout Increment"],
      ['They are two names for the exact same Scrum artifact', 'Ce sont deux noms pour exactement le même artefact Scrum'],
      ['Acceptance Criteria are mandatory in the Scrum Guide, whereas DoD is optional', "Les critères d'acceptation sont obligatoires dans le Scrum Guide, alors que la DoD est optionnelle"],
      ['Only the Scrum Master writes Acceptance Criteria', 'Seul le Scrum Master rédige les critères d’acceptation']
    ], [0],
    "Piège classique : la DoD est un engagement obligatoire du Scrum Guide commun à tout Increment, alors que les Acceptance Criteria (pratique complémentaire) sont spécifiques à un PBI donné.",
    'DoD is a Scrum commitment shared across the entire Increment; Acceptance Criteria are complementary and specific to a single PBI.',
    'Scrum Guide 2020 — Definition of Done'),
  Q('trap-ar-02', 'artifacts', 'single',
    'Can a Scrum Team strengthen its Definition of Done over time?',
    'Une Scrum Team peut-elle renforcer sa Definition of Done au fil du temps ?',
    [
      ['Yes; as Scrum Teams mature, their Definition of Done typically expands to include more stringent criteria for higher quality', 'Oui ; à mesure que la Scrum Team gagne en maturité, sa Definition of Done s’enrichit généralement de critères plus exigeants pour plus de qualité'],
      ['No; the Definition of Done is fixed permanently at project kick-off', 'Non ; la Definition of Done est figée définitivement au lancement'],
      ['Only if the organization changes its ISO certification', "Seulement si l'organisation change de certification ISO"],
      ['No; weakening the DoD is preferred to increase velocity', 'Non ; alléger la DoD est préférable pour augmenter la vélocité']
    ], [0],
    "La DoD est inspectée et adaptée (notamment en Sprint Retrospective) pour élever la qualité — jamais affaiblie pendant un Sprint.",
    'The DoD is inspected and adapted (e.g., at Sprint Retrospectives) to raise quality over time.',
    'Scrum Guide 2020 — Sprint Retrospective & DoD'),
  Q('trap-ar-03', 'artifacts', 'single',
    'Which artifact contains the Product Goal?',
    'Quel artefact contient le Product Goal ?',
    [
      ['The Product Backlog', 'Le Product Backlog'],
      ['The Sprint Backlog', 'Le Sprint Backlog'],
      ['The Increment', "L'Increment"],
      ['The Release Plan', 'Le plan de release']
    ], [0],
    "Le Product Goal se trouve DANS le Product Backlog ; le Sprint Goal dans le Sprint Backlog ; la Definition of Done est l'engagement de l'Increment.",
    'The Product Goal is in the Product Backlog. The rest of the Product Backlog emerges to define "what" will fulfill it.',
    'Scrum Guide 2020 — Commitment: Product Goal'),

  // ── Backlog (trap-bl-01..03) ──
  Q('trap-bl-01', 'backlog', 'single',
    'Why does the Scrum Guide use the word "ordered" instead of "prioritized" for the Product Backlog?',
    'Pourquoi le Scrum Guide utilise-t-il le mot « ordonné » (ordered) plutôt que « priorisé » (prioritized) pour le Product Backlog ?',
    [
      ['Because an ordered list has a single unambiguous sequence (#1, #2, #3…), whereas "priority" often leads to multiple items all marked "High priority"', "Parce qu'une liste ordonnée impose un rang unique sans ambiguïté (n° 1, n° 2, n° 3…), alors que « priorité » mène à dix éléments tous « Haute priorité »"],
      ['Because Scrum forbids considering business priority', 'Parce que Scrum interdit de tenir compte de la priorité métier'],
      ['Because items are ordered alphabetically', 'Parce que les éléments sont classés par ordre alphabétique'],
      ['There is no reason; it is a translation quirk', 'Aucune raison particulière']
    ], [0],
    "Nuance très appréciée au PSPO I : ordonner force le PO à trancher ce qui passe avant quoi (en combinant valeur, risque, dépendances, coût).",
    'Ordering creates a single clear sequence taking value, risk, dependencies, and learning into account—avoiding ties like multiple "High Priority" items.',
    'Scrum Guide 2020 — Product Backlog'),
  Q('trap-bl-02', 'backlog', 'single',
    'Situation: During Sprint Planning, an item at the top of the Product Backlog is not yet refined enough for the Developers to understand it. What should happen?',
    "Mise en situation : au Sprint Planning, un élément en tête du Product Backlog n'est pas assez affiné pour être compris par les Developers. Que doit-il se passer ?",
    [
      ['The Developers and Product Owner collaborate to clarify it if possible; if it still cannot be Done in one Sprint, they select ready items and refine it for a future Sprint', "Les Developers et le PO collaborent pour le clarifier si possible ; s'il ne peut toujours pas être Done en un Sprint, ils sélectionnent des éléments prêts et l'affinent pour un futur Sprint"],
      ['Cancel the Sprint Planning until next week', "Annuler le Sprint Planning jusqu'à la semaine prochaine"],
      ['The Scrum Master rejects the item using a formal Definition of Ready gate', 'Le Scrum Master rejette l’élément via une barrière formelle Definition of Ready'],
      ['The Developers must accept it anyway and guess the requirements', 'Les Developers doivent l’accepter quand même et deviner le besoin']
    ], [0],
    "Piège : la « Definition of Ready » n'est PAS une barrière officielle du Scrum Guide. On collabore pour clarifier ou on prend ce qui peut être Done en un Sprint.",
    'There is no rigid "Definition of Ready" gate in Scrum; the team collaborates to clarify items or selects items that can be Done within the Sprint.',
    'Scrum Guide 2020 — Product Backlog & Sprint Planning'),
  Q('trap-bl-03', 'backlog', 'single',
    'Can a Product Backlog item be removed from the Product Backlog before it is ever built?',
    'Un élément du Product Backlog peut-il être supprimé avant d’avoir jamais été développé ?',
    [
      ['Yes; removing low-value or obsolete items reduces clutter and keeps the backlog focused on the Product Goal', "Oui ; supprimer les éléments obsolètes ou à faible valeur réduit le bruit et garde le backlog focalisé sur le Product Goal"],
      ['No; every item ever added must eventually be implemented', 'Non ; tout élément ajouté doit finir par être implémenté'],
      ['Only with unanimous approval from all stakeholders', 'Seulement avec l’accord unanime de toutes les parties prenantes'],
      ['Only at the end of the fiscal year', 'Uniquement en fin d’exercice fiscal']
    ], [0],
    "Le Product Backlog est émergent et vivant : le PO peut ajouter, modifier, réordonner ou supprimer des éléments à tout moment pour maximiser la valeur.",
    'The Product Backlog is dynamic: the PO can add, re-order, or remove obsolete items at any time.',
    'Scrum Guide 2020 — Product Backlog'),

  // ── Valeur (trap-va-01..03) ──
  Q('trap-va-01', 'value', 'single',
    'A feature is delivered on time, on budget, with zero bugs, yet customers never adopt it. From a PSPO perspective, was value delivered?',
    'Une fonctionnalité est livrée à temps, dans le budget, avec zéro bug, mais aucun client ne l’adopte. Du point de vue PSPO, a-t-on délivré de la valeur ?',
    [
      ['No; outputs (on time, on budget) do not equal value unless they produce a positive outcome for users or the business', "Non ; un output (à temps, dans le budget) n'équivaut pas à de la valeur s'il ne produit pas d'outcome positif pour les utilisateurs ou l'entreprise"],
      ['Yes; meeting time, budget, and scope is the definition of value', 'Oui ; respecter délai, budget et périmètre définit la valeur'],
      ['Yes, because zero bugs guarantees ROI', 'Oui, car zéro bug garantit le ROI'],
      ['Only if the Scrum Team’s velocity increased', 'Seulement si la vélocité de la Scrum Team a augmenté']
    ], [0],
    "Principe central PSPO I : on ne mesure pas le succès par le triangle délai/budget/périmètre (output), mais par la valeur réelle (outcome).",
    'Delivering on time and on budget is output; true value is validated only through realized customer and business outcomes.',
    'Scrum.org — Evidence-Based Management'),
  Q('trap-va-02', 'value', 'single',
    'When is the best time to pivot or stop investing in a product?',
    'Quel est le meilleur moment pour pivoter ou arrêter d’investir dans un produit ?',
    [
      ['When empirical evidence shows that Unrealized Value is low and continued investment will no longer yield sufficient return compared to alternatives', "Lorsque les preuves empiriques montrent que l'Unrealized Value est faible et que poursuivre l'investissement n'apporte plus un retour suffisant par rapport aux alternatives"],
      ['Never; once funded, a product must run forever', 'Jamais ; une fois financé, un produit doit tourner indéfiniment'],
      ['Only when the code stops compiling', 'Uniquement quand le code ne compile plus'],
      ['As soon as the first Sprint finishes', 'Dès la fin du premier Sprint']
    ], [0],
    "Un vrai Product Owner gère tout le cycle de vie du produit, y compris la décision de pivoter ou de retirer un produit quand la valeur potentielle est épuisée.",
    'A Product Owner manages the full product lifecycle, including pivoting or retiring a product when evidence shows low remaining value.',
    'PSPO I — Product Lifecycle & EBM'),
  Q('trap-va-03', 'value', 'single',
    'Why is "Maximizing the amount of work NOT done" closely aligned with the Product Owner’s accountability?',
    'Pourquoi « maximiser la quantité de travail NON fait » est-il directement aligné avec la responsabilité du Product Owner ?',
    [
      ['Because saying no to low-value features avoids waste, reduces TCO, and focuses capacity on high-impact outcomes', 'Parce que dire non aux fonctionnalités à faible valeur évite le gaspillage, réduit le TCO et concentre la capacité sur les impacts forts'],
      ['Because it encourages Developers to work fewer hours', 'Parce que cela encourage les Developers à moins travailler'],
      ['Because it shrinks the Sprint length to one day', 'Parce que cela réduit le Sprint à un jour'],
      ['Because it eliminates the Sprint Review', 'Parce que cela supprime la Sprint Review']
    ], [0],
    "Lean thinking + Manifeste Agile : chaque fonctionnalité inutile ajoutée coûte cher à bâtir ET à maintenir toute la vie du produit (TCO).",
    'Saying no to low-value work eliminates waste, lowers TCO, and directs team effort toward the highest-value outcomes.',
    'Scrum Guide 2020 — Lean Thinking & PSPO I'),

  // ── Prévisions & EBM (trap-fc-01..03) ──
  Q('trap-fc-01', 'forecast', 'single',
    'In Evidence-Based Management, a product has very high Current Value (CV) today, but very low Unrealized Value (UV). What does this signal to the Product Owner?',
    'Dans EBM, un produit a une Current Value (CV) très élevée aujourd’hui, mais une Unrealized Value (UV) très faible. Qu’est-ce que cela indique au Product Owner ?',
    [
      ['The product is mature/cash-cow with little room to grow in its current market; heavy feature investment may yield diminishing returns—focus on sustaining value or exploring new markets', "Le produit est mature avec peu de marge de croissance sur son marché actuel ; investir massivement en nouvelles fonctionnalités risque d'avoir un faible rendement — optimiser ou explorer de nouveaux marchés"],
      ['The product is failing and must be shut down tomorrow', 'Le produit échoue et doit être fermé demain'],
      ['The Developers are working too slowly', 'Les Developers travaillent trop lentement'],
      ['The team needs to double its story point velocity', "L'équipe doit doubler sa vélocité"]
    ], [0],
    "Lecture fine EBM : CV élevé + UV faible = marché saturé / produit mature. Investir aveuglément ne crée plus beaucoup de valeur additionnelle.",
    'High CV + low UV signals a mature product in a saturated market where heavy new-feature investment has diminishing returns.',
    'Scrum.org — Evidence-Based Management Guide'),
  Q('trap-fc-02', 'forecast', 'single',
    'Why is comparing velocity across two different Scrum Teams considered a harmful anti-pattern?',
    'Pourquoi comparer la vélocité de deux Scrum Teams différentes est-il un anti-pattern dangereux ?',
    [
      ['Story points and velocity are relative to each team’s own calibration; comparing teams encourages gaming the numbers and hurts transparency and value', 'Les story points et la vélocité sont relatifs à chaque équipe ; les comparer pousse à gonfler les chiffres et nuit à la transparence et à la valeur'],
      ['Because Scrum forbids measuring anything', 'Parce que Scrum interdit toute mesure'],
      ['Because only one team can have a velocity per company', 'Parce qu’une seule équipe peut avoir une vélocité par entreprise'],
      ['Because velocity is measured in euros', 'Parce que la vélocité se mesure en euros']
    ], [0],
    "Piège incontournable : la vélocité est un indicateur interne à une équipe pour ses propres prévisions, jamais une métrique de comparaison ou de performance entre équipes.",
    'Velocity is a team-specific forecasting metric, never a cross-team performance benchmark.',
    'PSPO I — Forecasting & Metrics'),
  Q('trap-fc-03', 'forecast', 'single',
    'In EBM, what is the "Immediate Tactical Goal" vs. the "Intermediate Goal" vs. the "Strategic Goal"?',
    'Dans EBM, comment s’articulent Strategic Goal, Intermediate Goal et Immediate Tactical Goal ?',
    [
      ['Strategic Goal = long-term aspirational state; Intermediate Goal = milestone toward it (like a Product Goal); Immediate Tactical Goal = near-term step (like a Sprint Goal)', 'Strategic Goal = cap long terme ; Intermediate Goal = jalon intermédiaire (comme un Product Goal) ; Immediate Tactical Goal = étape à court terme (comme un Sprint Goal)'],
      ['They are three names for the Daily Scrum', 'Ce sont trois noms pour le Daily Scrum'],
      ['Strategic Goal is owned by Developers; Tactical Goal by the CEO', 'Le Strategic Goal appartient aux Developers ; le Tactical Goal au PDG'],
      ['EBM does not use goals', "EBM n'utilise pas d'objectifs"]
    ], [0],
    "Alignement EBM + Scrum : Strategic Goal (vision) → Intermediate Goal (Product Goal) → Immediate Tactical Goal (Sprint Goal).",
    'EBM aligns Strategic Goals (long-term), Intermediate Goals (e.g., Product Goal), and Immediate Tactical Goals (e.g., Sprint Goal).',
    'Scrum.org — Evidence-Based Management Guide'),

  // ── Parties prenantes (trap-sh-01..03) ──
  Q('trap-sh-01', 'stakeholders', 'single',
    'Situation: A stakeholder bypasses the Product Owner and adds an urgent ticket directly into the active Sprint Backlog tool. What should happen?',
    "Mise en situation : une partie prenante contourne le Product Owner et ajoute directement un ticket urgent dans l'outil du Sprint Backlog en cours. Que doit-il se passer ?",
    [
      ['Remove it from the Sprint Backlog, route it to the Product Owner for the Product Backlog, and have the Scrum Master coach the stakeholder on Scrum boundaries', "Le retirer du Sprint Backlog, le rediriger vers le Product Owner pour le Product Backlog, et demander au Scrum Master d'accompagner la partie prenante sur les règles Scrum"],
      ['Leave it in the Sprint Backlog because the stakeholder marked it urgent', 'Le laisser dans le Sprint Backlog car la partie prenante l’a marqué urgent'],
      ['Cancel the Sprint immediately', 'Annuler le Sprint immédiatement'],
      ['Have the Developers work overtime to finish it silently', 'Faire travailler les Developers en heures supplémentaires pour le finir discrètement']
    ], [0],
    "Seuls les Developers modifient le Sprint Backlog, et seul le Product Owner gère le Product Backlog. Le Scrum Master aide l'organisation à respecter ce fonctionnement.",
    'Only Developers manage the Sprint Backlog and only the PO manages the Product Backlog; the Scrum Master coaches stakeholders to respect these boundaries.',
    'Scrum Guide 2020 — Product Owner & Sprint Backlog'),
  Q('trap-sh-02', 'stakeholders', 'single',
    'During the Sprint Review, stakeholders realize market conditions shifted drastically. Can the Product Backlog be adapted right there during the Sprint Review?',
    'Pendant la Sprint Review, les parties prenantes constatent un fort changement du marché. Le Product Backlog peut-il être adapté sur place pendant la Sprint Review ?',
    [
      ['Yes; collaborating with stakeholders to inspect the Increment and adjust the Product Backlog to meet new opportunities is a core outcome of the Sprint Review', "Oui ; collaborer avec les parties prenantes pour inspecter l'Increment et ajuster le Product Backlog face aux nouvelles opportunités est un objectif clé de la Sprint Review"],
      ['No; the Product Backlog can only be edited during Sprint Planning', 'Non ; le Product Backlog ne peut être modifié qu’au Sprint Planning'],
      ['No; changes require a formal 2-week change request process', 'Non ; les changements exigent un processus formel de 2 semaines'],
      ['Only if the Scrum Master approves the market shift', 'Seulement si le Scrum Master approuve le changement de marché']
    ], [0],
    "Le Scrum Guide indique explicitement : « The Product Backlog may also be adjusted to meet new opportunities » pendant la Sprint Review.",
    'The Scrum Guide states that during the Sprint Review, the Product Backlog may be adjusted to meet new opportunities.',
    'Scrum Guide 2020 — Sprint Review'),
  Q('trap-sh-03', 'stakeholders', 'single',
    'Who is responsible for engaging stakeholders so their needs are reflected in the Product Backlog?',
    'Qui est responsable d’impliquer les parties prenantes afin que leurs besoins soient reflétés dans le Product Backlog ?',
    [
      ['The Product Owner (with support from the Scrum Master to facilitate collaboration as needed)', 'Le Product Owner (soutenu par le Scrum Master pour faciliter la collaboration au besoin)'],
      ['The Developers exclusively', 'Les Developers exclusivement'],
      ['The legal department', 'Le service juridique'],
      ['No one; stakeholders must submit tickets themselves', 'Personne ; les parties prenantes doivent soumettre leurs tickets elles-mêmes']
    ], [0],
    "Le Product Owner représente les besoins de nombreuses parties prenantes dans le Product Backlog, et le Scrum Master facilite la collaboration avec elles sur demande ou au besoin.",
    'The Product Owner represents stakeholder needs in the Product Backlog, supported by the Scrum Master facilitating collaboration as needed.',
    'Scrum Guide 2020 — Product Owner & Scrum Master')
];
