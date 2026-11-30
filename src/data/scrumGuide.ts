export interface GuideSection {
  id: string;
  category: string;
  titleEn: string;
  titleFr: string;
  bodyEn: string[];
  bodyFr: string[];
}

/**
 * Synthèse fidèle et structurée du Scrum Guide 2020 (EN / FR), consultable hors-ligne.
 * Attribution : Ken Schwaber & Jeff Sutherland — The Scrum Guide (November 2020),
 * publié sous licence Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0).
 * Source officielle : https://scrumguides.org/
 */
export const SCRUM_GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'definition',
    category: 'Fondations',
    titleEn: 'Scrum Definition',
    titleFr: 'Définition de Scrum',
    bodyEn: [
      'Scrum is a lightweight framework that helps people, teams and organizations generate value through adaptive solutions for complex problems.',
      'In a nutshell, Scrum requires a Scrum Master to foster an environment where: (1) A Product Owner orders the work for a complex problem into a Product Backlog; (2) The Scrum Team turns a selection of the work into an Increment of value during a Sprint; (3) The Scrum Team and its stakeholders inspect the results and adjust for the next Sprint; (4) Repeat.',
      'Scrum is purposefully incomplete, only defining the parts required to implement Scrum theory. It is built upon by the collective intelligence of the people using it.'
    ],
    bodyFr: [
      'Scrum est un cadre léger qui aide les personnes, les équipes et les organisations à générer de la valeur grâce à des solutions adaptatives à des problèmes complexes.',
      'En résumé, un Scrum Master favorise un environnement où : (1) un Product Owner ordonne le travail dans un Product Backlog ; (2) la Scrum Team transforme une sélection du travail en un Increment de valeur pendant un Sprint ; (3) la Scrum Team et les parties prenantes inspectent les résultats et ajustent pour le Sprint suivant ; (4) on répète.',
      "Scrum est volontairement incomplet et s'appuie sur l'intelligence collective des personnes qui l'utilisent."
    ]
  },
  {
    id: 'theory',
    category: 'Fondations',
    titleEn: 'Scrum Theory (Empiricism & Lean Thinking)',
    titleFr: 'Théorie Scrum (Empirisme & Lean Thinking)',
    bodyEn: [
      'Scrum is founded on empiricism and lean thinking. Empiricism asserts that knowledge comes from experience and making decisions based on what is observed. Lean thinking reduces waste and focuses on the essentials.',
      'Scrum employs an iterative, incremental approach to optimize predictability and to control risk.',
      'Three pillars uphold every implementation of empirical process control: Transparency (the emergent process and work must be visible to those performing and receiving it), Inspection (artifacts and progress toward agreed goals must be inspected frequently), and Adaptation (adjustments must be made as soon as possible when aspects deviate).'
    ],
    bodyFr: [
      "Scrum repose sur l'empirisme (la connaissance provient de l'expérience et des décisions fondées sur l'observation) et le lean thinking (réduire le gaspillage et se concentrer sur l'essentiel).",
      "Scrum utilise une approche itérative et incrémentale pour optimiser la prédictibilité et maîtriser le risque.",
      "Trois piliers soutiennent le contrôle empirique : Transparence (le travail et le processus doivent être visibles), Inspection (les artefacts et la progression vers les objectifs sont inspectés fréquemment) et Adaptation (des ajustements sont faits dès que possible en cas de dérive)."
    ]
  },
  {
    id: 'values',
    category: 'Fondations',
    titleEn: 'Scrum Values',
    titleFr: 'Les 5 Valeurs Scrum',
    bodyEn: [
      'Successful use of Scrum depends on people becoming more proficient in living five values: Commitment, Focus, Openness, Respect, and Courage.',
      'The Scrum Team commits to achieving its goals and supporting each other. Primary focus is on the work of the Sprint. The team and stakeholders are open about the work and challenges. Members respect each other as capable, independent people. They have the courage to do the right thing and work on tough problems.'
    ],
    bodyFr: [
      "Le succès de Scrum dépend de l'incarnation de cinq valeurs : Engagement (Commitment), Focus, Ouverture (Openness), Respect et Courage.",
      "Ces valeurs donnent une direction au travail, aux actions et au comportement de la Scrum Team, et renforcent les piliers empiriques pour bâtir la confiance."
    ]
  },
  {
    id: 'scrum-team',
    category: 'Équipe',
    titleEn: 'The Scrum Team',
    titleFr: 'La Scrum Team',
    bodyEn: [
      'The fundamental unit of Scrum is a small team of people, a Scrum Team. It consists of one Scrum Master, one Product Owner, and Developers. Within a Scrum Team, there are no sub-teams or hierarchies.',
      'Scrum Teams are cross-functional (all skills necessary to create value each Sprint) and self-managing (internally decide who does what, when, and how).',
      'The Scrum Team is small enough to remain nimble and large enough to complete significant work within a Sprint, typically 10 or fewer people. If teams become too large, they reorganize into multiple cohesive Scrum Teams sharing the same Product Goal, Product Backlog, and Product Owner.',
      'The entire Scrum Team is accountable for creating a valuable, useful Increment every Sprint.'
    ],
    bodyFr: [
      "L'unité fondamentale de Scrum est la Scrum Team : un Scrum Master, un Product Owner et des Developers. Il n'y a ni sous-équipes ni hiérarchie.",
      "Elle est pluridisciplinaire (cross-functional) et autogérée (self-managing : elle décide en interne qui fait quoi, quand et comment).",
      "Elle compte généralement 10 personnes ou moins. Si plusieurs équipes travaillent sur le même produit, elles partagent le même Product Goal, le même Product Backlog et le même Product Owner.",
      "Toute la Scrum Team est collectivement responsable de créer un Increment utile et de valeur à chaque Sprint."
    ]
  },
  {
    id: 'developers',
    category: 'Équipe',
    titleEn: 'Developers',
    titleFr: 'Les Developers',
    bodyEn: [
      'Developers are the people in the Scrum Team that are committed to creating any aspect of a usable Increment each Sprint.',
      'They are always accountable for: creating a plan for the Sprint (the Sprint Backlog); instilling quality by adhering to a Definition of Done; adapting their plan each day toward the Sprint Goal; and holding each other accountable as professionals.'
    ],
    bodyFr: [
      "Les Developers sont les membres de la Scrum Team engagés à créer tout aspect d'un Increment utilisable à chaque Sprint (pas uniquement des programmeurs).",
      "Ils sont responsables de : créer le Sprint Backlog ; instiller la qualité via la Definition of Done ; adapter leur plan chaque jour vers le Sprint Goal ; se tenir mutuellement responsables en tant que professionnels."
    ]
  },
  {
    id: 'product-owner',
    category: 'Équipe',
    titleEn: 'Product Owner',
    titleFr: 'Le Product Owner',
    bodyEn: [
      'The Product Owner is accountable for maximizing the value of the product resulting from the work of the Scrum Team.',
      'The Product Owner is also accountable for effective Product Backlog management, which includes: developing and explicitly communicating the Product Goal; creating and clearly communicating Product Backlog items; ordering Product Backlog items; and ensuring that the Product Backlog is transparent, visible and understood.',
      'The Product Owner may do the above work or may delegate the responsibility to others. Regardless, the Product Owner remains accountable.',
      'The Product Owner is one person, not a committee. For Product Owners to succeed, the entire organization must respect their decisions. Those wanting to change the Product Backlog can do so by trying to convince the Product Owner.'
    ],
    bodyFr: [
      "Le Product Owner est responsable de maximiser la valeur du produit résultant du travail de la Scrum Team.",
      "Il est responsable de la gestion efficace du Product Backlog : développer et communiquer explicitement le Product Goal ; créer et communiquer clairement les éléments ; les ordonner ; garantir un backlog transparent, visible et compris.",
      "Il peut déléguer ces activités tout en restant responsable (accountable). C'est une seule personne, pas un comité. L'organisation entière doit respecter ses décisions ; pour modifier le Product Backlog, il faut convaincre le Product Owner."
    ]
  },
  {
    id: 'scrum-master',
    category: 'Équipe',
    titleEn: 'Scrum Master',
    titleFr: 'Le Scrum Master',
    bodyEn: [
      'The Scrum Master is accountable for establishing Scrum as defined in the Scrum Guide and for the Scrum Team’s effectiveness.',
      'Scrum Masters are true leaders who serve the Scrum Team and the larger organization.',
      'They serve the Product Owner by helping find techniques for effective Product Goal definition and Product Backlog management, helping the Scrum Team understand the need for clear and concise items, helping establish empirical product planning, and facilitating stakeholder collaboration as requested or needed.'
    ],
    bodyFr: [
      "Le Scrum Master est responsable de l'établissement de Scrum tel que défini dans le Scrum Guide, ainsi que de l'efficacité de la Scrum Team.",
      "C'est un véritable leader au service de l'équipe et de l'organisation.",
      "Il sert le Product Owner en l'aidant sur les techniques de Product Goal et de Product Backlog, la planification produit empirique, et la facilitation avec les parties prenantes."
    ]
  },
  {
    id: 'sprint',
    category: 'Événements',
    titleEn: 'The Sprint',
    titleFr: 'Le Sprint',
    bodyEn: [
      'Sprints are the heartbeat of Scrum, where ideas are turned into value. They are fixed length events of one month or less to create consistency. A new Sprint starts immediately after the conclusion of the previous Sprint.',
      'During the Sprint: no changes are made that would endanger the Sprint Goal; quality does not decrease; the Product Backlog is refined as needed; and scope may be clarified and renegotiated with the Product Owner as more is learned.',
      'A Sprint could be cancelled if the Sprint Goal becomes obsolete. Only the Product Owner has the authority to cancel the Sprint.'
    ],
    bodyFr: [
      "Les Sprints sont le battement de cœur de Scrum : durée fixe d'un mois ou moins. Un nouveau Sprint démarre immédiatement après la fin du précédent.",
      "Pendant le Sprint : aucun changement ne doit menacer le Sprint Goal ; la qualité ne baisse pas ; le Product Backlog est affiné au besoin ; le périmètre peut être clarifié et renégocié avec le Product Owner à mesure qu'on apprend.",
      "Un Sprint peut être annulé si le Sprint Goal devient obsolète. Seul le Product Owner a l'autorité d'annuler un Sprint."
    ]
  },
  {
    id: 'sprint-planning',
    category: 'Événements',
    titleEn: 'Sprint Planning',
    titleFr: 'Sprint Planning',
    bodyEn: [
      'Sprint Planning initiates the Sprint by laying out the work to be performed. Timeboxed to a maximum of eight hours for a one-month Sprint (usually shorter for shorter Sprints).',
      'Topic One — Why is this Sprint valuable? The Product Owner proposes how the product could increase its value and utility. The whole Scrum Team collaborates to define a Sprint Goal.',
      'Topic Two — What can be Done this Sprint? Through discussion with the Product Owner, the Developers select items from the Product Backlog. Selecting how much can be completed is the Developers’ responsibility.',
      'Topic Three — How will the chosen work get done? The Developers plan the work necessary to create an Increment that meets the Definition of Done.'
    ],
    bodyFr: [
      "Le Sprint Planning lance le Sprint (maximum 8 heures pour un Sprint d'un mois, plus court sinon).",
      "Sujet 1 — Pourquoi ce Sprint a-t-il de la valeur ? Le PO propose comment accroître la valeur ; toute la Scrum Team définit le Sprint Goal.",
      "Sujet 2 — Que peut-on faire (Done) dans ce Sprint ? En discussion avec le PO, les Developers sélectionnent les éléments du Product Backlog.",
      "Sujet 3 — Comment le travail choisi sera-t-il accompli ? Les Developers planifient le travail nécessaire pour respecter la Definition of Done."
    ]
  },
  {
    id: 'daily-scrum',
    category: 'Événements',
    titleEn: 'Daily Scrum',
    titleFr: 'Daily Scrum',
    bodyEn: [
      'The purpose of the Daily Scrum is to inspect progress toward the Sprint Goal and adapt the Sprint Backlog as necessary, adjusting the upcoming planned work.',
      'It is a 15-minute event for the Developers of the Scrum Team, held at the same time and place every working day of the Sprint. If the Product Owner or Scrum Master are actively working on items in the Sprint Backlog, they participate as Developers.'
    ],
    bodyFr: [
      "Le Daily Scrum (15 minutes max, chaque jour ouvré) permet aux Developers d'inspecter leur progression vers le Sprint Goal et d'adapter le Sprint Backlog.",
      "Le format est libre (les 3 questions ne sont plus prescrites). Le PO et le Scrum Master y participent en tant que Developers uniquement s'ils travaillent activement sur le Sprint Backlog."
    ]
  },
  {
    id: 'sprint-review',
    category: 'Événements',
    titleEn: 'Sprint Review',
    titleFr: 'Sprint Review',
    bodyEn: [
      'The purpose of the Sprint Review is to inspect the outcome of the Sprint and determine future adaptations. Timeboxed to a maximum of four hours for a one-month Sprint.',
      'The Scrum Team presents the results of their work to key stakeholders and progress toward the Product Goal is discussed. Based on this information, attendees collaborate on what to do next and the Product Backlog may be adjusted.',
      'The Sprint Review is a working session and the Scrum Team should avoid limiting it to a presentation.'
    ],
    bodyFr: [
      "La Sprint Review (maximum 4 heures pour un Sprint d'un mois) inspecte le résultat du Sprint et détermine les adaptations futures avec les parties prenantes clés.",
      "On discute de la progression vers le Product Goal et on adapte le Product Backlog si besoin. C'est une session de travail collaborative, pas une simple présentation."
    ]
  },
  {
    id: 'sprint-retrospective',
    category: 'Événements',
    titleEn: 'Sprint Retrospective',
    titleFr: 'Sprint Retrospective',
    bodyEn: [
      'The purpose of the Sprint Retrospective is to plan ways to increase quality and effectiveness. Timeboxed to a maximum of three hours for a one-month Sprint.',
      'The Scrum Team inspects how the last Sprint went with regards to individuals, interactions, processes, tools, and their Definition of Done. The most impactful improvements are addressed as soon as possible and may be added to the Sprint Backlog for the next Sprint.'
    ],
    bodyFr: [
      "La Sprint Retrospective (maximum 3 heures pour un Sprint d'un mois) conclut le Sprint et vise à planifier des moyens d'accroître la qualité et l'efficacité.",
      "Réservée à la Scrum Team, elle inspecte les personnes, interactions, processus, outils et la Definition of Done. Les améliorations prioritaires peuvent être ajoutées au prochain Sprint Backlog."
    ]
  },
  {
    id: 'product-backlog',
    category: 'Artefacts',
    titleEn: 'Product Backlog & Product Goal',
    titleFr: 'Product Backlog & Product Goal',
    bodyEn: [
      'The Product Backlog is an emergent, ordered list of what is needed to improve the product. It is the single source of work undertaken by the Scrum Team.',
      'Product Backlog refinement is the act of breaking down and further defining items into smaller, more precise items. The Developers who will be doing the work are responsible for the sizing.',
      'Commitment — Product Goal: describes a future state of the product which can serve as a target for the Scrum Team to plan against. The Scrum Team must fulfill (or abandon) one objective before taking on the next.'
    ],
    bodyFr: [
      "Le Product Backlog est une liste ordonnée et émergente de ce qui est nécessaire pour améliorer le produit ; c'est la source unique de travail de la Scrum Team.",
      "Le refinement est une activité continue de découpage et de clarification. Les Developers qui font le travail sont responsables du dimensionnement (sizing).",
      "Engagement — Product Goal : décrit un état futur cible du produit. La Scrum Team ne poursuit qu'un seul Product Goal à la fois (l'atteindre ou l'abandonner avant le suivant)."
    ]
  },
  {
    id: 'sprint-backlog',
    category: 'Artefacts',
    titleEn: 'Sprint Backlog & Sprint Goal',
    titleFr: 'Sprint Backlog & Sprint Goal',
    bodyEn: [
      'The Sprint Backlog is composed of the Sprint Goal (why), the set of Product Backlog items selected for the Sprint (what), as well as an actionable plan for delivering the Increment (how).',
      'It is a plan by and for the Developers, updated throughout the Sprint as more is learned.',
      'Commitment — Sprint Goal: the single objective for the Sprint. It creates coherence and focus, encouraging the Scrum Team to work together rather than on separate initiatives.'
    ],
    bodyFr: [
      "Le Sprint Backlog rassemble le Sprint Goal (pourquoi), les éléments sélectionnés du Product Backlog (quoi) et un plan actionnable (comment).",
      "C'est un plan créé par et pour les Developers, mis à jour tout au long du Sprint.",
      "Engagement — Sprint Goal : l'objectif unique du Sprint qui crée cohérence, focus et flexibilité sur le périmètre exact."
    ]
  },
  {
    id: 'increment',
    category: 'Artefacts',
    titleEn: 'Increment & Definition of Done',
    titleFr: 'Increment & Definition of Done',
    bodyEn: [
      'An Increment is a concrete stepping stone toward the Product Goal. Multiple Increments may be created within a Sprint and delivered to stakeholders prior to the end of the Sprint.',
      'Commitment — Definition of Done: a formal description of the state of the Increment when it meets the quality measures required for the product. The moment a Product Backlog item meets the Definition of Done, an Increment is born.',
      'If an item does not meet the Definition of Done, it cannot be released or even presented at the Sprint Review; it returns to the Product Backlog. Multiple Scrum Teams on the same product must mutually define and comply with the same Definition of Done.'
    ],
    bodyFr: [
      "Un Increment est un pas concret vers le Product Goal. Plusieurs Increments peuvent être créés et livrés pendant un même Sprint.",
      "Engagement — Definition of Done : description formelle de la qualité requise. Un Increment naît dès qu'un élément respecte la DoD.",
      "Un élément non conforme à la DoD ne peut être ni livré ni présenté à la Sprint Review : il retourne dans le Product Backlog. Plusieurs équipes sur un même produit doivent partager la même DoD."
    ]
  },
  {
    id: 'end-note',
    category: 'Fondations',
    titleEn: 'End Note — Immutability',
    titleFr: 'Note de fin — Immutabilité',
    bodyEn: [
      'Scrum is free and offered in this Guide. The Scrum framework, as outlined herein, is immutable. While implementing only parts of Scrum is possible, the result is not Scrum. Scrum exists only in its entirety and functions well as a container for other techniques, methodologies, and practices.'
    ],
    bodyFr: [
      "Le cadre Scrum est gratuit et immuable. S'il est possible de n'en appliquer que des parties, le résultat n'est pas Scrum. Scrum n'existe que dans son intégralité et sert de conteneur pour d'autres techniques et pratiques."
    ]
  }
];
