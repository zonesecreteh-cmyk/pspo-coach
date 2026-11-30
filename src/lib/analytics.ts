import { QUESTIONS } from '../data/questions';
import { THEMES, type ThemeInfo } from '../data/themes';
import { themeMastery, todayKey } from './game';
import type { Attempt, Progress } from '../types';

export interface ThemeAnalytics {
  theme: ThemeInfo;
  total: number;
  mastered: number;
  seen: number;
  pct: number;
  accuracy: number | null;
}

export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface LeitnerDistribution {
  unseen: number;
  box1: number;
  box2: number;
  box3: number;
  box4: number;
  box5: number;
  total: number;
}

export interface DashboardMetrics {
  readinessIndex: number;
  overallAccuracy: number | null;
  totalAnswered: number;
  totalTimeMs: number;
  avgSecPerQuestion: number | null;
  examTrendDelta: number | null;
  masteredThemesCount: number;
  seenBankCount: number;
  leitner: LeitnerDistribution;
  themes: ThemeAnalytics[];
  weakestThemes: ThemeAnalytics[];
  heatmap: HeatmapDay[];
}

export function computeDashboardMetrics(
  progress: Progress,
  attempts: Attempt[],
  now = Date.now()
): DashboardMetrics {
  const statsList = Object.values(progress.qstats);
  const totalAnswered = statsList.reduce((sum, s) => sum + s.seen, 0);
  const totalCorrect = statsList.reduce((sum, s) => sum + s.correct, 0);
  const overallAccuracy = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : null;

  const totalTimeMs = attempts.reduce((sum, a) => sum + (a.durationMs || 0), 0);
  const totalAttemptQuestions = attempts.reduce((sum, a) => sum + (a.total || 0), 0);
  const avgSecPerQuestion =
    totalAttemptQuestions > 0 ? Math.round(totalTimeMs / 1000 / totalAttemptQuestions) : null;

  const exams = attempts.filter((a) => a.mode === 'exam' || a.mode === 'quick');
  let examTrendDelta: number | null = null;
  if (exams.length >= 2) {
    examTrendDelta = exams[0].scorePct - exams[1].scorePct;
  }

  // Distribution Leitner sur les 180 questions
  const leitner: LeitnerDistribution = {
    unseen: 0,
    box1: 0,
    box2: 0,
    box3: 0,
    box4: 0,
    box5: 0,
    total: QUESTIONS.length
  };
  for (const q of QUESTIONS) {
    const s = progress.qstats[q.id];
    if (!s) leitner.unseen++;
    else if (s.box <= 1) leitner.box1++;
    else if (s.box === 2) leitner.box2++;
    else if (s.box === 3) leitner.box3++;
    else if (s.box === 4) leitner.box4++;
    else leitner.box5++;
  }

  const themes: ThemeAnalytics[] = THEMES.map((theme) => {
    const m = themeMastery(progress, theme.id);
    return { theme, ...m };
  });

  const masteredThemesCount = themes.filter((t) => t.pct >= 80).length;
  const seenBankCount = QUESTIONS.length - leitner.unseen;

  const weakestThemes = [...themes]
    .sort((a, b) => a.pct - b.pct || (a.accuracy ?? -1) - (b.accuracy ?? -1))
    .slice(0, 3);

  // Indice composite de préparation PSPO I (0 à 100 %)
  const fullExams = attempts.filter((a) => a.mode === 'exam');
  const last3 = fullExams.slice(0, 3);
  const examScorePart =
    last3.length > 0
      ? Math.min(1, last3.reduce((s, a) => s + a.scorePct, 0) / (last3.length * 90)) *
        (last3.length / 3) *
        40
      : 0;
  const masteryPart = ((leitner.box3 + leitner.box4 + leitner.box5) / Math.max(1, QUESTIONS.length)) * 35;
  const coveragePart = (seenBankCount / Math.max(1, QUESTIONS.length)) * 15;
  const accuracyPart = ((overallAccuracy ?? 0) / 100) * 10;
  const readinessIndex = Math.min(100, Math.round(examScorePart + masteryPart + coveragePart + accuracyPart));

  // Heatmap d'activité sur les 84 derniers jours (12 semaines)
  const dayCounts: Record<string, number> = {};
  for (const a of attempts) {
    const k = todayKey(a.finishedAt);
    dayCounts[k] = (dayCounts[k] ?? 0) + a.total;
  }
  for (const s of statsList) {
    if (s.last) {
      const k = todayKey(s.last);
      dayCounts[k] = Math.max(dayCounts[k] ?? 0, 1);
    }
  }
  if (progress.daily?.date && progress.daily.count > 0) {
    dayCounts[progress.daily.date] = Math.max(dayCounts[progress.daily.date] ?? 0, progress.daily.count);
  }

  const heatmap: HeatmapDay[] = [];
  for (let i = 83; i >= 0; i--) {
    const k = todayKey(now - i * 86_400_000);
    const count = dayCounts[k] ?? 0;
    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : count < 10 ? 1 : count < 25 ? 2 : count < 50 ? 3 : 4;
    heatmap.push({ date: k, count, level });
  }

  return {
    readinessIndex,
    overallAccuracy,
    totalAnswered,
    totalTimeMs,
    avgSecPerQuestion,
    examTrendDelta,
    masteredThemesCount,
    seenBankCount,
    leitner,
    themes,
    weakestThemes,
    heatmap
  };
}
