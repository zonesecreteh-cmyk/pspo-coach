import type { ThemeId } from '../types';

export interface ThemeInfo {
  id: ThemeId;
  chapter: number;
  icon: string;
  color: string;
  /** Nom court pour les filtres et graphiques. */
  short: string;
  fr: string;
  en: string;
}

export const THEMES: ThemeInfo[] = [
  { id: 'theory', short: 'Théorie', chapter: 1, icon: '🧭', color: '#0071e3', fr: 'Théorie & valeurs Scrum', en: 'Scrum theory & values' },
  { id: 'team', short: 'Équipe', chapter: 2, icon: '🤝', color: '#5e5ce6', fr: 'Scrum Team & responsabilités', en: 'Scrum Team & accountabilities' },
  { id: 'po', short: 'Product Owner', chapter: 3, icon: '👑', color: '#ff9f0a', fr: 'Rôle du Product Owner', en: 'The Product Owner' },
  { id: 'events', short: 'Événements', chapter: 4, icon: '⏱️', color: '#30d158', fr: 'Événements Scrum', en: 'Scrum events' },
  { id: 'artifacts', short: 'Artefacts', chapter: 5, icon: '📦', color: '#0a84ff', fr: 'Artefacts & engagements', en: 'Artifacts & commitments' },
  { id: 'backlog', short: 'Backlog', chapter: 6, icon: '📋', color: '#bf5af2', fr: 'Gestion du Product Backlog', en: 'Product Backlog management' },
  { id: 'value', short: 'Valeur', chapter: 7, icon: '💎', color: '#ff375f', fr: 'Valeur, vision & stratégie produit', en: 'Product value & strategy' },
  { id: 'forecast', short: 'Prévisions & EBM', chapter: 8, icon: '📈', color: '#64d2ff', fr: 'Prévisions, releases & EBM', en: 'Forecasting, releases & EBM' },
  { id: 'stakeholders', short: 'Parties prenantes', chapter: 9, icon: '🌐', color: '#ff6961', fr: 'Parties prenantes & clients', en: 'Stakeholders & customers' }
];

export const themeInfo = (id: ThemeId | null | undefined) =>
  id ? THEMES.find((t) => t.id === id) : undefined;

export const themeName = (id: ThemeId | null | undefined) =>
  id ? (THEMES.find((t) => t.id === id)?.fr ?? id) : 'Tous les thèmes';

/** Paramètres de l'examen officiel PSPO I. */
export const EXAM = {
  questions: 80,
  minutes: 60,
  passPct: 85
};

/** Paramètres du Sprint Express (PBI-18). */
export const QUICK_EXAM = {
  questions: 20,
  minutes: 15,
  passPct: 85
};
