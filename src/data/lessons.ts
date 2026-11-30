import type { ThemeId } from '../types';

export interface Lesson {
  theme: ThemeId;
  summary: string;
  points: string[];
  glossary: [en: string, fr: string][];
  traps: string[];
}

/** Fiches de cours rédigées à partir du Scrum Guide 2020 et des sujets PSPO I. */
export const LESSONS: Lesson[] = [
  {
    theme: 'theory',
    summary:
      "Scrum est un cadre léger pour générer de la valeur grâce à des solutions adaptatives à des problèmes complexes. Il repose sur l'empirisme et le lean thinking.",
    points: [
      "Empirisme : la connaissance vient de l'expérience et des décisions basées sur l'observation.",
      'Lean thinking : réduire le gaspillage et se concentrer sur l’essentiel.',
      'Trois piliers : Transparence → Inspection → Adaptation. Sans transparence, l’inspection est trompeuse.',
      'Cinq valeurs : Engagement, Focus, Ouverture, Respect, Courage.',
      'Approche itérative et incrémentale pour optimiser la prédictibilité et maîtriser le risque.',
      'Le cadre est volontairement incomplet et immuable : n’en appliquer qu’une partie, ce n’est pas Scrum.'
    ],
    glossary: [
      ['Empiricism', 'Empirisme'],
      ['Transparency / Inspection / Adaptation', 'Transparence / Inspection / Adaptation'],
      ['Commitment, Focus, Openness, Respect, Courage', 'Engagement, Focus, Ouverture, Respect, Courage'],
      ['Self-managing', 'Autogérée']
    ],
    traps: [
      'La vélocité, les user stories et les story points ne font PAS partie du Scrum Guide.',
      "L'adaptation se fait dès que possible, pas uniquement pendant les événements."
    ]
  },
  {
    theme: 'team',
    summary:
      "La Scrum Team est une petite équipe (10 personnes ou moins), pluridisciplinaire et autogérée : un Scrum Master, un Product Owner et des Developers.",
    points: [
      'Pas de sous-équipes, pas de hiérarchie. Un seul objectif : le Product Goal.',
      'Pluridisciplinaire : l’équipe a toutes les compétences pour créer de la valeur à chaque Sprint.',
      'Autogérée : elle décide en interne qui fait quoi, quand et comment.',
      'Toute la Scrum Team est responsable de créer un Increment utile et de valeur à chaque Sprint.',
      'Developers : Sprint Backlog, qualité via la DoD, adaptation quotidienne du plan, responsabilité mutuelle.',
      "Scrum Master : responsable de l'établissement de Scrum et de l'efficacité de l'équipe ; un leader au service de l'équipe et de l'organisation.",
      'Plusieurs équipes sur un même produit : même Product Goal, même Product Backlog, même Product Owner.'
    ],
    glossary: [
      ['Accountability', 'Responsabilité (au sens « rendre des comptes »)'],
      ['Cross-functional', 'Pluridisciplinaire'],
      ['Developers', 'Developers (tous ceux qui créent l’Increment, pas seulement des codeurs)']
    ],
    traps: [
      'Le « 7 ± 2 » appartient aux anciennes versions : la réponse 2020 est « 10 ou moins ».',
      'Ce sont les Developers qui estiment (dimensionnent) les éléments, pas le PO.'
    ]
  },
  {
    theme: 'po',
    summary:
      "Le Product Owner est responsable de maximiser la valeur du produit résultant du travail de la Scrum Team. C'est une personne, pas un comité.",
    points: [
      'Gestion du Product Backlog : développer et communiquer le Product Goal ; créer et communiquer les éléments ; les ordonner ; garantir un backlog transparent, visible et compris.',
      'Il peut déléguer ce travail mais reste responsable.',
      "L'organisation entière doit respecter ses décisions.",
      'Pour changer le Product Backlog, il faut convaincre le Product Owner.',
      "Seul le PO peut annuler un Sprint, si le Sprint Goal devient obsolète.",
      'Pendant le Sprint, le périmètre peut être clarifié et renégocié avec le PO.',
      'Le PO propose comment le produit peut gagner en valeur en Sprint Planning ; toute l’équipe définit le Sprint Goal.'
    ],
    glossary: [
      ['Maximize value', 'Maximiser la valeur'],
      ['Order (the Product Backlog)', 'Ordonner (et non « prioriser »)'],
      ['Cancel the Sprint', 'Annuler le Sprint']
    ],
    traps: [
      'Le PO ne décide PAS combien d’éléments entrent dans le Sprint : ce sont les Developers.',
      "Le PO n'attribue pas de tâches et ne gère pas la performance des Developers.",
      'Le PO peut aussi être Developer : il participe alors à la Daily Scrum en tant que Developer.'
    ]
  },
  {
    theme: 'events',
    summary:
      'Le Sprint est le conteneur de tous les événements. Chaque événement est une occasion formelle d’inspecter et d’adapter.',
    points: [
      'Sprint : durée fixe ≤ 1 mois ; un nouveau Sprint commence dès la fin du précédent.',
      'Sprint Planning (8 h max pour 1 mois) : Pourquoi ? Quoi ? Comment ? → Sprint Goal + éléments + plan.',
      'Daily Scrum (15 min) : pour les Developers, inspecter la progression vers le Sprint Goal et adapter le Sprint Backlog.',
      'Sprint Review (4 h max) : inspecter le résultat du Sprint et déterminer les adaptations futures ; séance de travail avec les parties prenantes clés.',
      'Sprint Retrospective (3 h max) : améliorer la qualité et l’efficacité ; elle conclut le Sprint.',
      'Pendant le Sprint : pas de changement qui menace le Sprint Goal, la qualité ne baisse pas, le backlog est affiné si besoin.'
    ],
    glossary: [
      ['Timebox', 'Durée maximale (boîte de temps)'],
      ['Sprint Planning / Daily Scrum / Sprint Review / Sprint Retrospective', 'Mêmes termes en français'],
      ['Refinement', 'Affinage du backlog (activité, pas événement)']
    ],
    traps: [
      'Moyen mnémotechnique : 8 / 4 / 3 heures et 15 minutes.',
      "La Sprint Review n'est pas une validation obligatoire avant livraison.",
      'Le refinement n’est pas un événement Scrum.'
    ]
  },
  {
    theme: 'artifacts',
    summary:
      'Trois artefacts, chacun avec un engagement : Product Backlog → Product Goal ; Sprint Backlog → Sprint Goal ; Increment → Definition of Done.',
    points: [
      'Product Goal : état futur du produit, objectif à long terme ; un seul à la fois (atteint ou abandonné avant le suivant).',
      'Sprint Goal : objectif unique du Sprint, engagement des Developers ; il donne de la flexibilité sur le travail exact.',
      'Increment : marche concrète vers le Product Goal ; il doit être utilisable ; plusieurs possibles dans un Sprint.',
      "Definition of Done : description formelle de l'état de l'Increment quand il atteint les mesures de qualité requises.",
      "DoD organisationnelle = minimum pour toutes les équipes ; sinon la Scrum Team en crée une.",
      'Plusieurs équipes sur un produit : une DoD commune.',
      "Un élément non Done n'est ni livré ni présenté ; il retourne dans le Product Backlog."
    ],
    glossary: [
      ['Commitment', 'Engagement'],
      ['Definition of Done (DoD)', 'Définition de « Terminé »'],
      ['Usable', 'Utilisable']
    ],
    traps: [
      'Un Increment peut être livré avant la fin du Sprint.',
      'Le Product Goal est DANS le Product Backlog.'
    ]
  },
  {
    theme: 'backlog',
    summary:
      "Le Product Backlog est une liste émergente et ordonnée de ce qui est nécessaire pour améliorer le produit. C'est l'unique source de travail de la Scrum Team.",
    points: [
      'Il n’est jamais complet ; il évolue en permanence.',
      'Refinement : activité continue pour découper et préciser les éléments (description, ordre, taille…).',
      'Les éléments réalisables en un Sprint sont considérés prêts pour la sélection.',
      'Le haut du backlog est plus détaillé que le bas.',
      'Le PO ordonne selon ce qui maximise la valeur : valeur, risque, dépendances, apprentissage.',
      'La dette technique doit être rendue transparente.'
    ],
    glossary: [
      ['Product Backlog item (PBI)', 'Élément du Product Backlog'],
      ['Refinement', 'Affinage'],
      ['Emergent', 'Émergent']
    ],
    traps: [
      "La règle des « 10 % de capacité » pour le refinement a été retirée en 2020.",
      "La Definition of Ready n'est pas dans le Scrum Guide.",
      'Il n’y a pas de « Sprint 0 » ni de « hardening Sprint » dans Scrum.'
    ]
  },
  {
    theme: 'value',
    summary:
      'Le PO maximise la valeur : il se concentre sur les résultats (outcomes) et non sur la quantité produite (output).',
    points: [
      'Un produit est un vecteur de valeur : périmètre clair, parties prenantes connues, utilisateurs bien définis.',
      'Vision produit → Product Goal → Sprint Goals : du « pourquoi » au concret.',
      'Outcome = changement observable chez les clients ; output = ce qui a été produit.',
      'Livrer petit et souvent pour valider des hypothèses et réduire le risque.',
      'Supprimer une fonctionnalité peu utilisée et coûteuse peut augmenter la valeur.',
      'MVP : apprendre avec le moins d’effort possible, sans sacrifier la DoD.'
    ],
    glossary: [
      ['Outcome vs Output', 'Résultat vs Production'],
      ['Total cost of ownership', 'Coût total de possession'],
      ['Minimum Viable Product', 'Produit minimum viable']
    ],
    traps: [
      'La vélocité ou le nombre de fonctionnalités ne mesurent pas la valeur.',
      'Le coût déjà dépensé (sunk cost) ne justifie pas de continuer.'
    ]
  },
  {
    theme: 'forecast',
    summary:
      "Dans un environnement complexe, on prévoit à partir de ce qui s'est déjà passé. L'Evidence-Based Management (EBM) aide à mesurer la valeur.",
    points: [
      'Burn-down, burn-up, flux cumulé : utiles, mais ne remplacent pas l’empirisme.',
      'Seul ce qui est déjà arrivé peut servir aux décisions prospectives.',
      'Un Increment peut être livré à tout moment dès qu’il est Done.',
      'EBM – 4 Key Value Areas : Current Value, Unrealized Value, Ability to Innovate, Time to Market.',
      'EBM – objectifs : Strategic Goal → Intermediate Goals → Immediate Tactical Goals.',
      'Prévision ≠ engagement : rester transparent sur l’incertitude et mettre à jour.'
    ],
    glossary: [
      ['Forecast', 'Prévision'],
      ['Lead time', 'Délai de bout en bout'],
      ['Key Value Areas (KVA)', 'Domaines clés de valeur']
    ],
    traps: [
      "La vélocité n'est pas un artefact Scrum.",
      'Release frequency → Time to Market ; dette technique → Ability to Innovate.'
    ]
  },
  {
    theme: 'stakeholders',
    summary:
      "Le PO représente les besoins des parties prenantes dans le Product Backlog et collabore avec elles, notamment en Sprint Review.",
    points: [
      'Sprint Review : séance de travail avec les parties prenantes clés, pas une simple démo.',
      'Daily Scrum et Rétrospective : réservées à la Scrum Team (la Daily aux Developers).',
      'Toute nouvelle demande passe par le Product Owner et le Product Backlog.',
      'En cas de conflit : écouter, comprendre, puis décider selon la valeur.',
      "L'usage réel est la meilleure preuve de valeur : livrer et observer."
    ],
    glossary: [
      ['Stakeholder', 'Partie prenante'],
      ['Customer / User', 'Client / Utilisateur'],
      ['Feedback', 'Retour']
    ],
    traps: [
      "Les parties prenantes n'assistent pas à la Daily Scrum pour un point d'avancement.",
      'Le PO ne se contente pas de transmettre : il décide.'
    ]
  }
];

export const LESSON_BY_THEME = Object.fromEntries(LESSONS.map((l) => [l.theme, l])) as Record<
  ThemeId,
  Lesson
>;
