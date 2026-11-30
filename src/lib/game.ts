/**
 * Couche de motivation (Sprint 13 — « Recentrage »).
 *
 * Principe : ne récompenser que ce qui prépare réellement à l'examen PSPO I.
 *  - Séance du jour   : un objectif quotidien calculé (révisions dues + nouvelles + points faibles)
 *  - Série            : nombre de jours consécutifs où la séance du jour est terminée
 *  - Indice de préparation (0–100) : couverture + maîtrise + derniers examens chronométrés
 *  - Jalons           : 9 étapes ordonnées qui mènent au Product Goal
 *  - Prochaine action : une seule recommandation, la plus utile maintenant
 */
import { QUESTIONS } from '../data/questions';
import { THEMES, type ThemeInfo } from '../data/themes';
import type { Attempt, DailyGoalState, DayLog, Progress, ThemeId } from '../types';

export const DEFAULT_DAILY_GOAL = 10;
const DAY = 86_400_000;

export function todayKey(now = Date.now()): string {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/* ───────────── Objectif quotidien ───────────── */

export function getDailyGoal(progress: Progress, now = Date.now()): DailyGoalState {
  const today = todayKey(now);
  const d = progress.daily;
  if (!d || d.date !== today) return { date: today, count: 0, goal: d?.goal ?? DEFAULT_DAILY_GOAL };
  return d;
}

export function nextDailyGoal(prev: DailyGoalState | undefined, delta: number, now = Date.now()): DailyGoalState {
  const today = todayKey(now);
  const goal = prev?.goal ?? DEFAULT_DAILY_GOAL;
  const count = prev && prev.date === today ? prev.count + delta : delta;
  return { date: today, count, goal };
}

/** Objectif du jour : celui du plan de révision (date d'examen) ou 10 questions par défaut. */
export function dailyTarget(progress: Progress, now = Date.now()): number {
  return computeStudyPlan(progress, now).recommendedDaily;
}

/** Patch du journal d'activité après `delta` questions répondues. */
export function logAnswers(progress: Progress, delta: number, now = Date.now()): Record<string, DayLog> {
  const key = todayKey(now);
  const cur = progress.dayLog?.[key];
  return { [key]: { n: (cur?.n ?? 0) + delta, goal: cur?.goal ?? dailyTarget(progress, now) } };
}

export function todayLog(progress: Progress, now = Date.now()): DayLog {
  return progress.dayLog?.[todayKey(now)] ?? { n: 0, goal: dailyTarget(progress, now) };
}

const validated = (d: DayLog | undefined) => Boolean(d && d.n >= d.goal);

/* ───────────── Série de jours ───────────── */

export interface StreakInfo {
  count: number;
  best: number;
  todayDone: boolean;
}

export function getStreak(progress: Progress, now = Date.now()): StreakInfo {
  const log = progress.dayLog ?? {};
  const todayDone = validated(log[todayKey(now)]);
  // La série reste « vivante » tant que la journée n'est pas finie : on part d'hier si aujourd'hui n'est pas encore validé.
  let count = 0;
  for (let i = todayDone ? 0 : 1; validated(log[todayKey(now - i * DAY)]); i++) count++;

  let best = 0;
  let run = 0;
  let prev: number | null = null;
  for (const key of Object.keys(log).filter((k) => validated(log[k])).sort()) {
    const t = new Date(`${key}T12:00:00`).getTime();
    run = prev !== null && Math.round((t - prev) / DAY) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  return { count, best: Math.max(best, count, progress.streak?.best ?? 0), todayDone };
}

export interface WeekDay {
  key: string;
  label: string;
  n: number;
  goal: number;
  done: boolean;
  isToday: boolean;
  isFuture: boolean;
}

/** Les 7 derniers jours (aujourd'hui à droite) : la série se lit d'un coup d'œil, quel que soit le jour. */
export function weekDays(progress: Progress, now = Date.now()): WeekDay[] {
  const labels = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  const today = todayKey(now);
  return Array.from({ length: 7 }, (_, i) => {
    const t = now - (6 - i) * DAY;
    const key = todayKey(t);
    const entry = progress.dayLog?.[key];
    return {
      key,
      label: labels[new Date(t).getDay()],
      n: entry?.n ?? 0,
      goal: entry?.goal ?? dailyTarget(progress, now),
      done: validated(entry),
      isToday: key === today,
      isFuture: false
    };
  });
}

/* ───────────── Maîtrise par thème ───────────── */

export function themeMastery(progress: Progress, theme: ThemeId) {
  const qs = QUESTIONS.filter((q) => q.theme === theme);
  const stats = qs.map((q) => progress.qstats[q.id]).filter(Boolean);
  const mastered = stats.filter((s) => s.box >= 3).length;
  const seen = stats.length;
  const totalAttempts = stats.reduce((n, s) => n + s.seen, 0);
  const correctAttempts = stats.reduce((n, s) => n + s.correct, 0);
  const pct = qs.length ? Math.round((mastered / qs.length) * 100) : 0;
  const accuracy = totalAttempts ? Math.round((correctAttempts / totalAttempts) * 100) : null;
  return { total: qs.length, mastered, seen, pct, accuracy };
}

export function weakestTheme(progress: Progress): { theme: ThemeInfo; pct: number } {
  return THEMES.map((theme) => ({ theme, pct: themeMastery(progress, theme.id).pct })).sort(
    (a, b) => a.pct - b.pct
  )[0];
}

/* ───────────── Indice de préparation ───────────── */

export const READY_PCT = 90;

const TIERS = [
  { min: 0, name: 'Découverte', hint: 'Faites le tour des 9 thèmes.' },
  { min: 25, name: 'Fondations', hint: 'Les bases sont posées : consolidez thème par thème.' },
  { min: 50, name: 'Consolidation', hint: 'Commencez les examens rapides chronométrés.' },
  { min: 75, name: 'Presque prêt', hint: 'Enchaînez les examens blancs complets.' }
];

export interface Readiness {
  score: number;
  coverage: number;
  mastery: number;
  examAvg: number;
  examCount: number;
  /** Nombre d'examens blancs complets ≥ 90 % parmi les 3 derniers (Product Goal). */
  goalExams: number;
  goalMet: boolean;
  tier: { name: string; hint: string };
  nextTier: { name: string; min: number } | null;
}

export function computeReadiness(progress: Progress, attempts: Attempt[]): Readiness {
  const total = QUESTIONS.length || 1;
  const stats = QUESTIONS.map((q) => progress.qstats[q.id]);
  const coverage = Math.round((stats.filter(Boolean).length / total) * 100);
  const mastery = Math.round((stats.filter((s) => s && s.box >= 3).length / total) * 100);
  const timed = attempts.filter((a) => a.mode === 'exam' || a.mode === 'quick').slice(0, 3);
  const examAvg = timed.length ? Math.round(timed.reduce((n, a) => n + a.scorePct, 0) / timed.length) : 0;
  const last3 = attempts.filter((a) => a.mode === 'exam').slice(0, 3);
  const goalExams = last3.filter((a) => a.scorePct >= READY_PCT).length;
  const goalMet = last3.length === 3 && goalExams === 3;
  const score = Math.min(100, Math.round(0.2 * coverage + 0.4 * mastery + 0.4 * examAvg));

  let idx = 0;
  TIERS.forEach((t, i) => {
    if (score >= t.min) idx = i;
  });
  const tier = goalMet ? { name: "Prêt pour l'examen", hint: 'Product Goal atteint : vous pouvez vous inscrire.' } : TIERS[idx];
  const next = TIERS[idx + 1];
  return {
    score,
    coverage,
    mastery,
    examAvg,
    examCount: timed.length,
    goalExams,
    goalMet,
    tier,
    nextTier: goalMet ? null : next ? { name: next.name, min: next.min } : { name: "Prêt pour l'examen", min: 100 }
  };
}

/* ───────────── Prochaine action conseillée ───────────── */

export type NextAction =
  | { kind: 'theme'; theme: ThemeInfo; title: string; reason: string }
  | { kind: 'quick' | 'exam'; title: string; reason: string };

export function nextAction(progress: Progress, attempts: Attempt[], now = Date.now()): NextAction {
  const r = computeReadiness(progress, attempts);
  const weak = weakestTheme(progress);
  const lastTimed = attempts.find((a) => a.mode === 'exam' || a.mode === 'quick');
  const daysSinceTimed = lastTimed ? (now - lastTimed.finishedAt) / DAY : Infinity;

  if (r.mastery >= 70 && daysSinceTimed >= 2) {
    return { kind: 'exam', title: 'Passer un examen blanc complet', reason: '80 questions en 60 minutes, pour viser 3 examens à 90 %.' };
  }
  if (r.mastery >= 40 && daysSinceTimed >= 2) {
    return { kind: 'quick', title: 'Faire un examen rapide', reason: '20 questions chronométrées pour vous habituer au rythme.' };
  }
  return {
    kind: 'theme',
    theme: weak.theme,
    title: `S'entraîner : ${weak.theme.short}`,
    reason: `Votre thème le moins maîtrisé (${weak.pct} %).`
  };
}

/* ───────────── Jalons ───────────── */

export interface Milestone {
  id: string;
  title: string;
  desc: string;
  current: number;
  target: number;
  done: boolean;
}

export function computeMilestones(progress: Progress, attempts: Attempt[], now = Date.now()): Milestone[] {
  const exams = attempts.filter((a) => a.mode === 'exam');
  const masteredCount = Object.values(progress.qstats).filter((s) => s.box >= 3).length;
  const themesVisited = THEMES.filter((t) => themeMastery(progress, t.id).seen >= 5).length;
  const themes80 = THEMES.filter((t) => themeMastery(progress, t.id).pct >= 80).length;
  const r = computeReadiness(progress, attempts);
  const list: Omit<Milestone, 'done'>[] = [
    { id: 'first', title: 'Première séance', desc: 'Terminer une première série de questions', current: Math.min(attempts.length, 1), target: 1 },
    { id: 'lessons', title: 'Les 9 fiches lues', desc: 'Lire la fiche de chaque thème', current: Object.keys(progress.lessonsRead).length, target: THEMES.length },
    { id: 'tour', title: 'Tour des 9 thèmes', desc: 'Répondre à 5 questions dans chaque thème', current: themesVisited, target: THEMES.length },
    { id: 'streak', title: 'Série de 7 jours', desc: 'Terminer la séance du jour 7 jours de suite', current: Math.min(getStreak(progress, now).best, 7), target: 7 },
    { id: 'hundred', title: '100 questions maîtrisées', desc: 'Réussies plusieurs fois de suite', current: Math.min(masteredCount, 100), target: 100 },
    { id: 'quick', title: 'Examen rapide réussi', desc: '20 questions en 15 min, 85 % ou plus', current: attempts.some((a) => a.mode === 'quick' && a.passed) ? 1 : 0, target: 1 },
    { id: 'exam', title: 'Examen blanc réussi', desc: '80 questions en 60 min, 85 % ou plus', current: exams.some((a) => a.passed) ? 1 : 0, target: 1 },
    { id: 'themes80', title: '9 thèmes à 80 %', desc: 'Maîtriser 80 % des questions de chaque thème', current: themes80, target: THEMES.length },
    { id: 'goal', title: 'Product Goal', desc: '3 derniers examens blancs à 90 % ou plus', current: r.goalMet ? 3 : r.goalExams, target: 3 }
  ];
  return list.map((m) => ({ ...m, done: m.current >= m.target }));
}

/* ───────────── Plan de révision (séance du jour) ───────────── */

export interface StudyPlan {
  examDate: string | null;
  daysLeft: number | null;
  unmasteredCount: number;
  dueCount: number;
  recommendedDaily: number;
  todayIds: string[];
}

/** Calcule la séance du jour : révisions dues, puis questions jamais vues, puis questions fragiles. */
export function computeStudyPlan(progress: Progress, now = Date.now()): StudyPlan {
  const dueIds = Object.entries(progress.qstats)
    .filter(([, s]) => s.due <= now)
    .sort((a, b) => a[1].box - b[1].box || a[1].due - b[1].due)
    .map(([id]) => id);
  const unseenIds = QUESTIONS.filter((q) => !progress.qstats[q.id]).map((q) => q.id);
  const weakIds = QUESTIONS.filter((q) => {
    const s = progress.qstats[q.id];
    return s && s.box < 3 && !dueIds.includes(q.id);
  }).map((q) => q.id);
  const unmasteredCount = QUESTIONS.filter((q) => (progress.qstats[q.id]?.box ?? 0) < 3).length;

  let daysLeft: number | null = null;
  if (progress.examDate) {
    const target = new Date(`${progress.examDate}T09:00:00`).getTime();
    if (!Number.isNaN(target)) daysLeft = Math.max(0, Math.ceil((target - now) / DAY));
  }

  let recommendedDaily = progress.daily?.goal ?? DEFAULT_DAILY_GOAL;
  if (daysLeft !== null) {
    recommendedDaily = Math.max(10, Math.min(40, Math.ceil((unmasteredCount * 1.5) / Math.max(1, daysLeft))));
  }

  const todayIds: string[] = [];
  for (const pool of [dueIds, unseenIds, weakIds]) {
    for (const id of pool) {
      if (todayIds.length >= recommendedDaily) break;
      if (!todayIds.includes(id)) todayIds.push(id);
    }
  }
  return { examDate: progress.examDate ?? null, daysLeft, unmasteredCount, dueCount: dueIds.length, recommendedDaily, todayIds };
}
