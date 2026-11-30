// PBI-16 — Tests automatisés du moteur de quiz et de la couche de motivation (Node Test Runner + esbuild).
// Usage : npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

async function loadTs(relPath) {
  const entry = fileURLToPath(new URL(relPath, import.meta.url));
  const res = await build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'neutral'
  });
  return import('data:text/javascript;base64,' + Buffer.from(res.outputFiles[0].text).toString('base64'));
}

const quiz = await loadTs('../src/lib/quiz.ts');
const game = await loadTs('../src/lib/game.ts');
const data = await loadTs('../src/data/questions.ts');
const themes = await loadTs('../src/data/themes.ts');
const guide = await loadTs('../src/data/scrumGuide.ts');
const analytics = await loadTs('../src/lib/analytics.ts');

test('Banque de questions PBI-15 : au moins 180 questions et 20 par thème', () => {
  assert.ok(data.QUESTIONS.length >= 180, `Attendu >= 180 questions, reçu ${data.QUESTIONS.length}`);
  for (const t of themes.THEMES) {
    const count = data.QUESTIONS.filter((q) => q.theme === t.id).length;
    assert.ok(count >= 20, `Thème ${t.id} : attendu >= 20, reçu ${count}`);
  }
});

test('isCorrect valide les choix uniques, multiples et vrai/faux', () => {
  const single = { correct: [1] };
  assert.equal(quiz.isCorrect(single, [1]), true);
  assert.equal(quiz.isCorrect(single, [0]), false);
  assert.equal(quiz.isCorrect(single, []), false);
  assert.equal(quiz.isCorrect(single, undefined), false);

  const multi = { correct: [0, 2, 3] };
  assert.equal(quiz.isCorrect(multi, [3, 0, 2]), true);
  assert.equal(quiz.isCorrect(multi, [0, 2]), false);
  assert.equal(quiz.isCorrect(multi, [0, 1, 2, 3]), false);
});

test('nextStat applique la répétition espacée Leitner (boîtes 1 à 5)', () => {
  const t0 = 1_700_000_000_000;
  const s1 = quiz.nextStat(undefined, true, t0);
  assert.equal(s1.box, 2);
  assert.equal(s1.seen, 1);
  assert.equal(s1.correct, 1);
  assert.ok(s1.due > t0);

  const sMax = quiz.nextStat({ seen: 4, correct: 4, box: 5, due: t0, last: t0 }, true, t0);
  assert.equal(sMax.box, 5);

  const sFail = quiz.nextStat(sMax, false, t0);
  assert.equal(sFail.box, 1);
  assert.equal(sFail.due, t0);
});

test('createSession (exam) tire 80 questions équilibrées sur les 9 thèmes', () => {
  const s = quiz.createSession({ mode: 'exam', device: 'd1', deviceName: 'PC' });
  assert.equal(s.questionIds.length, 80);
  assert.equal(s.timeLimitMs, 60 * 60_000);
  const counts = {};
  for (const id of s.questionIds) {
    const q = data.QUESTION_BY_ID[id];
    counts[q.theme] = (counts[q.theme] ?? 0) + 1;
  }
  for (const t of themes.THEMES) {
    assert.ok(counts[t.id] >= 8 && counts[t.id] <= 9, `Thème ${t.id} déséquilibré : ${counts[t.id]}`);
  }
});

test('createSession (quick) tire 20 questions en 15 minutes et ne mélange pas Vrai/Faux', () => {
  const s = quiz.createSession({ mode: 'quick', device: 'd1', deviceName: 'PC' });
  assert.equal(s.questionIds.length, 20);
  assert.equal(s.timeLimitMs, 15 * 60_000);
  for (const id of s.questionIds) {
    const q = data.QUESTION_BY_ID[id];
    if (q.type === 'tf') {
      assert.deepEqual(s.optionOrder[id], [0, 1]);
    }
  }
});

test('gradeSession calcule le score, le verdict 85 % et le détail par thème', () => {
  const ids = data.QUESTIONS.slice(0, 10).map((q) => q.id);
  const s = quiz.createSession({ mode: 'practice', ids, device: 'd1', deviceName: 'PC' });
  // 9 bonnes réponses sur 10 -> 90 % -> réussi
  ids.forEach((id, idx) => {
    const q = data.QUESTION_BY_ID[id];
    s.answers[id] = idx < 9 ? [...q.correct] : [99];
  });
  const a = quiz.gradeSession(s);
  assert.equal(a.total, 10);
  assert.equal(a.correct, 9);
  assert.equal(a.scorePct, 90);
  assert.equal(a.passed, true);
});

test('Motivation (PBI-46) : séance du jour, série de jours et semaine', () => {
  const day = (d) => Date.UTC(2026, 10, d, 12, 0, 0);
  const now = day(30);
  const log = {
    [game.todayKey(day(27))]: { n: 12, goal: 10 },
    [game.todayKey(day(28))]: { n: 10, goal: 10 },
    [game.todayKey(day(29))]: { n: 15, goal: 10 },
    [game.todayKey(day(30))]: { n: 4, goal: 10 }
  };
  const p = { qstats: {}, lessonsRead: {}, lang: 'both', dayLog: log };
  // Aujourd'hui n'est pas encore validé : la série reste vivante (27, 28, 29).
  const st = game.getStreak(p, now);
  assert.equal(st.count, 3);
  assert.equal(st.todayDone, false);
  assert.equal(st.best, 3);
  // Une fois l'objectif atteint aujourd'hui, la série passe à 4.
  const p2 = { ...p, dayLog: { ...log, [game.todayKey(now)]: { n: 10, goal: 10 } } };
  assert.equal(game.getStreak(p2, now).count, 4);
  // Un jour manqué casse la série.
  const p3 = { ...p, dayLog: { [game.todayKey(day(27))]: { n: 10, goal: 10 } } };
  assert.equal(game.getStreak(p3, now).count, 0);

  const week = game.weekDays(p2, now);
  assert.equal(week.length, 7);
  assert.equal(week.filter((d) => d.isToday).length, 1);
  assert.ok(week.find((d) => d.isToday).done);

  const patch = game.logAnswers(p, 3, now);
  assert.equal(patch[game.todayKey(now)].n, 7);
});

test("Motivation (PBI-46) : Indice de préparation, paliers et Product Goal", () => {
  const empty = game.computeReadiness({ qstats: {}, lessonsRead: {}, lang: 'both' }, []);
  assert.equal(empty.score, 0);
  assert.equal(empty.tier.name, 'Découverte');
  assert.equal(empty.goalMet, false);

  const now = Date.UTC(2026, 10, 30, 12, 0, 0);
  const qstats = Object.fromEntries(data.QUESTIONS.map((q) => [q.id, { seen: 3, correct: 3, box: 4, due: now, last: now }]));
  const exam = (id, pct) => ({ id, mode: 'exam', theme: null, total: 80, correct: Math.round(pct * 0.8), scorePct: pct, passed: pct >= 85, durationMs: 3_000_000, finishedAt: now, byTheme: {}, questionIds: [], answers: {} });
  const full = game.computeReadiness({ qstats, lessonsRead: {}, lang: 'both' }, [exam('a', 92), exam('b', 95), exam('c', 90)]);
  assert.equal(full.goalExams, 3);
  assert.equal(full.goalMet, true);
  assert.equal(full.tier.name, "Prêt pour l'examen");
  assert.ok(full.score >= 90);

  const notYet = game.computeReadiness({ qstats, lessonsRead: {}, lang: 'both' }, [exam('a', 92), exam('b', 84), exam('c', 90)]);
  assert.equal(notYet.goalExams, 2);
  assert.equal(notYet.goalMet, false);
});
test('PBI-19 & PBI-22 : Scrum Guide hors-ligne et plan de révision quotidien', () => {
  assert.ok(guide.SCRUM_GUIDE_SECTIONS.length >= 15);
  assert.ok(guide.SCRUM_GUIDE_SECTIONS.every((s) => s.titleEn && s.titleFr && s.bodyEn.length && s.bodyFr.length));

  const now = Date.UTC(2026, 10, 29, 10, 0, 0);
  const plan = game.computeStudyPlan(
    { qstats: {}, lessonsRead: {}, lang: 'both', examDate: '2026-12-19' },
    now
  );
  assert.equal(plan.daysLeft, 20);
  assert.ok(plan.recommendedDaily >= 10 && plan.recommendedDaily <= 40);
  assert.equal(plan.todayIds.length, plan.recommendedDaily);
});

test('Sprint 5 (PBI-28) : computeDashboardMetrics calcule KPI, Leitner, radar et heatmap 84 jours', () => {
  const now = Date.UTC(2026, 10, 29, 12, 0, 0);
  const sampleAttempts = [
    { id: 'a2', mode: 'exam', theme: null, total: 80, correct: 72, scorePct: 90, passed: true, durationMs: 2_400_000, finishedAt: now, byTheme: {}, questionIds: [], answers: {} },
    { id: 'a1', mode: 'exam', theme: null, total: 80, correct: 64, scorePct: 80, passed: false, durationMs: 2_800_000, finishedAt: now - 86_400_000, byTheme: {}, questionIds: [], answers: {} }
  ];
  const m = analytics.computeDashboardMetrics(
    { qstats: { 'th-01': { seen: 3, correct: 3, box: 4, due: now + 86_400_000, last: now } }, lessonsRead: {}, lang: 'both' },
    sampleAttempts,
    now
  );
  assert.equal(m.heatmap.length, 84);
  assert.equal(m.themes.length, 9);
  assert.equal(m.weakestThemes.length, 3);
  assert.equal(m.examTrendDelta, 10);
  assert.equal(m.leitner.box4, 1);
  assert.equal(m.leitner.unseen, data.QUESTIONS.length - 1);
  assert.ok(m.avgSecPerQuestion > 0 && m.avgSecPerQuestion <= 45);
});

test('Défi Survie : session sans limite de temps sur toute la banque', () => {
  const s = quiz.createSession({ mode: 'survival', device: 'd1', deviceName: 'PC' });
  assert.equal(s.questionIds.length, data.QUESTIONS.length);
  assert.equal(s.timeLimitMs, null);
});

test('Jalons (PBI-46) : 9 étapes ordonnées jusqu’au Product Goal et prochaine action', () => {
  const now = Date.UTC(2026, 10, 30, 12, 0, 0);
  const p = { qstats: {}, lessonsRead: {}, lang: 'both' };
  const ms = game.computeMilestones(p, [], now);
  assert.equal(ms.length, 9);
  assert.equal(ms[ms.length - 1].id, 'goal');
  assert.ok(ms.every((m) => !m.done));
  const a = { id: 'x', mode: 'practice', theme: 'po', total: 10, correct: 8, scorePct: 80, passed: false, durationMs: 1, finishedAt: now, byTheme: {}, questionIds: [], answers: {} };
  assert.equal(game.computeMilestones(p, [a], now)[0].done, true);
  // Sans maîtrise, la prochaine action conseillée est le thème le plus faible.
  const next = game.nextAction(p, [], now);
  assert.equal(next.kind, 'theme');
});
test('Sprint 7 (PBI-32) : Banque enrichie à 207 questions dont 27 pièges Scrum.org', () => {
  assert.ok(data.QUESTIONS.length >= 207, `Attendu >= 207, reçu ${data.QUESTIONS.length}`);
  assert.equal(data.TRAP_QUESTION_IDS.length, 27);
  for (const t of themes.THEMES) {
    const count = data.QUESTIONS.filter((q) => q.theme === t.id).length;
    assert.ok(count >= 23, `Thème ${t.id} : attendu >= 23, reçu ${count}`);
  }
});

test('Défi Blitz : 3 minutes sur toute la banque', () => {
  const s = quiz.createSession({ mode: 'blitz', device: 'd1', deviceName: 'PC' });
  assert.equal(s.questionIds.length, data.QUESTIONS.length);
  assert.equal(s.timeLimitMs, 3 * 60_000);
});
