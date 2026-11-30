export type ThemeId =
  | 'theory'
  | 'team'
  | 'po'
  | 'events'
  | 'artifacts'
  | 'backlog'
  | 'value'
  | 'forecast'
  | 'stakeholders';

export type QType = 'single' | 'multi' | 'tf';

export interface Bilingual {
  en: string;
  fr: string;
}

export interface Question {
  id: string;
  theme: ThemeId;
  type: QType;
  en: string;
  fr: string;
  options: Bilingual[];
  /** Index des bonnes réponses dans `options` (ordre d'origine). */
  correct: number[];
  expFr: string;
  expEn: string;
  /** Référence dans le Scrum Guide 2020 ou autre source. */
  ref?: string;
}

export type Lang = 'en' | 'fr' | 'both' | 'en-hint';
export type Mode = 'daily' | 'exam' | 'quick' | 'practice' | 'review' | 'survival' | 'blitz';
export type ThemePref = 'system' | 'light' | 'dark';

/** Session (challenge) en cours — synchronisée entre les appareils. */
export interface Session {
  id: string;
  mode: Mode;
  theme: ThemeId | null;
  questionIds: string[];
  /** Ordre d'affichage des options pour chaque question (index d'origine). */
  optionOrder: Record<string, number[]>;
  /** Réponses choisies (index d'origine). */
  answers: Record<string, number[]>;
  /** En entraînement : questions déjà corrigées. */
  revealed: Record<string, boolean>;
  flagged: string[];
  index: number;
  elapsedMs: number;
  timeLimitMs: number | null;
  startedAt: number;
  updatedAt: number;
  device: string;
  deviceName: string;
}

export interface ThemeScore {
  correct: number;
  total: number;
}

export interface Attempt {
  id: string;
  mode: Mode;
  theme: ThemeId | null;
  total: number;
  correct: number;
  scorePct: number;
  passed: boolean;
  durationMs: number;
  finishedAt: number;
  byTheme: Partial<Record<ThemeId, ThemeScore>>;
  questionIds: string[];
  answers: Record<string, number[]>;
  xpEarned?: number;
}

/** Statistiques par question (répétition espacée de type Leitner). */
export interface QStat {
  seen: number;
  correct: number;
  box: number;
  due: number;
  last: number;
}

export interface StreakState {
  count: number;
  best: number;
  lastDate: string;
}

export interface DailyGoalState {
  date: string;
  count: number;
  goal: number;
}

export interface ReminderState {
  enabled: boolean;
  time: string;
  lastNotifiedDate?: string;
}

/** Journal d'activité : questions répondues par jour (clé AAAA-MM-JJ) et objectif du jour. */
export interface DayLog {
  n: number;
  goal: number;
}

export interface Progress {
  qstats: Record<string, QStat>;
  lessonsRead: Record<string, number>;
  lang: Lang;
  xp?: number;
  streak?: StreakState;
  daily?: DailyGoalState;
  bestCombo?: number;
  bestSurvival?: number;
  bestBlitz?: number;
  themePref?: ThemePref;
  sound?: boolean;
  flashcardsMastered?: string[];
  favorites?: string[];
  notes?: Record<string, string>;
  examDate?: string;
  reminder?: ReminderState;
  dayLog?: Record<string, DayLog>;
}
