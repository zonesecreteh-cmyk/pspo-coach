import { QUESTIONS, QUESTION_BY_ID } from '../data/questions';
import { EXAM, QUICK_EXAM, THEMES } from '../data/themes';
import type { Attempt, Mode, Progress, QStat, Question, Session, ThemeId } from '../types';

export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const DAY = 86_400_000;
/** Intervalles Leitner par boîte (en jours). */
const INTERVALS = [0, 0, 1, 3, 7, 21];

export function nextStat(prev: QStat | undefined, ok: boolean, now = Date.now()): QStat {
  const box = ok ? Math.min((prev?.box ?? 1) + 1, 5) : 1;
  return {
    seen: (prev?.seen ?? 0) + 1,
    correct: (prev?.correct ?? 0) + (ok ? 1 : 0),
    box,
    due: now + INTERVALS[box] * DAY,
    last: now
  };
}

export function isCorrect(q: Question, selected: number[] | undefined): boolean {
  if (!selected || selected.length !== q.correct.length) return false;
  return q.correct.every((c) => selected.includes(c));
}

export function dueQuestionIds(progress: Progress, now = Date.now()): string[] {
  return Object.entries(progress.qstats)
    .filter(([id, s]) => QUESTION_BY_ID[id] && s.due <= now)
    .sort((a, b) => a[1].box - b[1].box || a[1].due - b[1].due)
    .map(([id]) => id);
}

interface NewSessionOpts {
  mode: Mode;
  theme?: ThemeId | null;
  count?: number;
  ids?: string[];
  device: string;
  deviceName: string;
}

/** Tirage équilibré sur les 9 thèmes (round-robin mélangé) pour les examens et Sprints Express. */
function balancedPick(count: number): Question[] {
  const buckets = shuffle(THEMES.map((t) => shuffle(QUESTIONS.filter((q) => q.theme === t.id))));
  const out: Question[] = [];
  let added = true;
  while (out.length < count && added) {
    added = false;
    for (const b of buckets) {
      if (out.length >= count) break;
      const q = b.pop();
      if (q) {
        out.push(q);
        added = true;
      }
    }
  }
  return shuffle(out);
}

export function createSession(o: NewSessionOpts): Session {
  let picked: Question[];
  if (o.ids) {
    picked = o.ids.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
  } else if ((o.mode === 'exam' || o.mode === 'quick') && !o.theme) {
    const count = o.mode === 'exam' ? EXAM.questions : QUICK_EXAM.questions;
    picked = balancedPick(count);
  } else if (o.mode === 'survival' || o.mode === 'blitz') {
    picked = shuffle(o.theme ? QUESTIONS.filter((q) => q.theme === o.theme) : QUESTIONS);
  } else {
    const pool = shuffle(o.theme ? QUESTIONS.filter((q) => q.theme === o.theme) : QUESTIONS);
    const count = o.count ?? pool.length;
    picked = pool.slice(0, count);
  }
  const now = Date.now();
  const timeLimitMs =
    o.mode === 'exam'
      ? EXAM.minutes * 60_000
      : o.mode === 'quick'
        ? QUICK_EXAM.minutes * 60_000
        : o.mode === 'blitz'
          ? 3 * 60_000
          : null;
  return {
    id: uid(),
    mode: o.mode,
    theme: o.theme ?? null,
    questionIds: picked.map((q) => q.id),
    optionOrder: Object.fromEntries(
      picked.map((q) => {
        const idx = q.options.map((_, i) => i);
        return [q.id, q.type === 'tf' ? idx : shuffle(idx)];
      })
    ),
    answers: {},
    revealed: {},
    flagged: [],
    index: 0,
    elapsedMs: 0,
    timeLimitMs,
    startedAt: now,
    updatedAt: now,
    device: o.device,
    deviceName: o.deviceName
  };
}

export function gradeSession(s: Session): Attempt {
  const byTheme: Attempt['byTheme'] = {};
  let correct = 0;
  for (const id of s.questionIds) {
    const q = QUESTION_BY_ID[id];
    if (!q) continue;
    const ok = isCorrect(q, s.answers[id]);
    if (ok) correct++;
    const t = (byTheme[q.theme] ??= { correct: 0, total: 0 });
    t.total++;
    if (ok) t.correct++;
  }
  const total = s.questionIds.length;
  const scorePct = total ? Math.round((correct / total) * 100) : 0;
  const passPct = s.mode === 'quick' ? QUICK_EXAM.passPct : EXAM.passPct;
  return {
    id: s.id,
    mode: s.mode,
    theme: s.theme,
    total,
    correct,
    scorePct,
    passed: scorePct >= passPct,
    durationMs: s.elapsedMs,
    finishedAt: Date.now(),
    byTheme,
    questionIds: s.questionIds,
    answers: s.answers
  };
}

export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60);
  const sec = total % 60;
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export const modeLabel: Record<Mode, string> = {
  daily: 'Séance du jour',
  exam: 'Examen blanc',
  quick: 'Examen rapide',
  practice: 'Entraînement',
  review: 'Révision',
  survival: 'Défi Survie',
  blitz: 'Défi Blitz'
};
