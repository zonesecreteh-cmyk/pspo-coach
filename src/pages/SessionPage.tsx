import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../lib/store';
import { formatDuration, gradeSession, isCorrect, modeLabel, nextStat } from '../lib/quiz';
import { playCorrect, playVictory, playWrong } from '../lib/sound';
import { QUESTION_BY_ID } from '../data/questions';
import { themeName } from '../data/themes';
import QuestionView from '../components/QuestionView';
import { LANG_LABEL } from '../components/Bi';
import Icon from '../components/Icon';
import type { QStat, Session } from '../types';

const SAVE_DEBOUNCE_MS = 800;
const PERSIST_TIMER_EVERY_S = 15;

export default function SessionPage() {
  const { active, saveActive, finishSession, recordStats, progress, setLang, deviceId, deviceName } = useData();
  const nav = useNavigate();
  const [s, setS] = useState<Session | null>(active);
  const [showTr, setShowTr] = useState(false);
  const sRef = useRef<Session | null>(active);
  const finishing = useRef(false);
  const saveTimer = useRef<number | undefined>(undefined);
  const lang = progress.lang;

  /* Adopter l'état distant : nouveau challenge, ou progression faite sur l'autre ordinateur. */
  useEffect(() => {
    if (finishing.current || !active) return;
    const cur = sRef.current;
    if (!cur || cur.id !== active.id || (active.device !== deviceId && active.updatedAt > cur.updatedAt)) {
      sRef.current = active;
      setS(active);
    }
  }, [active, deviceId]);

  const flush = useCallback(() => {
    window.clearTimeout(saveTimer.current);
    if (sRef.current && !finishing.current) void saveActive(sRef.current);
  }, [saveActive]);

  const flushRef = useRef(flush);
  flushRef.current = flush;

  const commit = useCallback(
    (patch: Partial<Session>) => {
      const cur = sRef.current;
      if (!cur || finishing.current) return;
      const n: Session = { ...cur, ...patch, updatedAt: Date.now(), device: deviceId, deviceName };
      sRef.current = n;
      setS(n);
      window.clearTimeout(saveTimer.current);
      saveTimer.current = window.setTimeout(() => flushRef.current(), SAVE_DEBOUNCE_MS);
    },
    [deviceId, deviceName]
  );

  const commitRef = useRef(commit);
  commitRef.current = commit;

  const finish = useCallback(() => {
    const cur = sRef.current;
    if (!cur || finishing.current) return;
    finishing.current = true;
    window.clearTimeout(saveTimer.current);
    const stats: Record<string, QStat> = {};
    let unrevealedCount = 0;
    for (const id of cur.questionIds) {
      const q = QUESTION_BY_ID[id];
      const sel = cur.answers[id];
      if (!q || !sel?.length || cur.revealed[id]) continue;
      const ok = isCorrect(q, sel);
      stats[id] = nextStat(progress.qstats[id], ok);
      unrevealedCount++;
    }
    const effectiveSession: Session =
      cur.mode === 'survival' || cur.mode === 'blitz'
        ? {
            ...cur,
            questionIds: cur.questionIds.filter((qid) => cur.revealed[qid] || cur.answers[qid]?.length)
          }
        : cur;
    const attempt = gradeSession(effectiveSession.questionIds.length ? effectiveSession : { ...cur, questionIds: cur.questionIds.slice(0, 1) });
    if (attempt.passed && (cur.mode === 'exam' || cur.mode === 'quick')) playVictory();
    void finishSession(attempt, stats, unrevealedCount);
    nav(`/results/${attempt.id}`, { replace: true });
  }, [finishSession, nav, progress.qstats]);

  const finishRef = useRef(finish);
  finishRef.current = finish;

  /* Chronomètre : ne tourne que lorsque la fenêtre est visible. */
  useEffect(() => {
    let ticks = 0;
    const iv = window.setInterval(() => {
      const cur = sRef.current;
      if (!cur || finishing.current || document.visibilityState !== 'visible') return;
      const n = { ...cur, elapsedMs: cur.elapsedMs + 1000 };
      sRef.current = n;
      setS(n);
      if (++ticks % PERSIST_TIMER_EVERY_S === 0) commitRef.current({});
      if (n.timeLimitMs && n.elapsedMs >= n.timeLimitMs) finishRef.current();
    }, 1000);
    const onHide = () => {
      if (document.visibilityState === 'hidden') flushRef.current();
    };
    const onPageHide = () => flushRef.current();
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.clearInterval(iv);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onPageHide);
      flushRef.current();
    };
  }, []);

  const id = s ? s.questionIds[s.index] : '';

  /* Réinitialiser la traduction à la demande à chaque changement de question */
  useEffect(() => {
    setShowTr(false);
  }, [id]);
  const q = id ? QUESTION_BY_ID[id] : undefined;
  const selected = (s && id ? s.answers[id] : undefined) ?? [];
  const isTimedExam = s ? s.mode === 'exam' || s.mode === 'quick' : false;
  const isSurvival = s?.mode === 'survival';
  const isBlitz = s?.mode === 'blitz';
  const revealed = Boolean(s && !isTimedExam && s.revealed[id]);
  const survivalStats = (() => {
    if (!s || (!isSurvival && !isBlitz)) return { lives: 3, score: 0 };
    let wrong = 0;
    let right = 0;
    for (const qid of s.questionIds) {
      if (!s.revealed[qid]) continue;
      const item = QUESTION_BY_ID[qid];
      if (!item) continue;
      if (isCorrect(item, s.answers[qid])) right++;
      else wrong++;
    }
    return { lives: Math.max(0, 3 - wrong), score: right };
  })();
  const survivalOver = isSurvival && survivalStats.lives <= 0;
  const last = Boolean(s && (s.index === s.questionIds.length - 1 || survivalOver));

  const check = useCallback(() => {
    const cur = sRef.current;
    if (!cur || !q) return;
    const sel = cur.answers[q.id] ?? [];
    if (!sel.length || cur.revealed[q.id]) return;
    const ok = isCorrect(q, sel);
    const nextSurvivalScore = cur.mode === 'survival' ? survivalStats.score + (ok ? 1 : 0) : undefined;
    const nextBlitzScore = cur.mode === 'blitz' ? survivalStats.score + (ok ? 1 : 0) : undefined;
    if (ok) playCorrect();
    else playWrong();
    commit({ revealed: { ...cur.revealed, [q.id]: true } });
    void recordStats(
      { [q.id]: nextStat(progress.qstats[q.id], ok) },
      { questionsDelta: 1, survivalScore: nextSurvivalScore, blitzScore: nextBlitzScore }
    );
  }, [commit, progress.qstats, q, recordStats, survivalStats.score]);

  /* Navigation clavier fluide : flèches ← →, chiffres 1-5 pour choisir, Entrée pour valider / suivant */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const cur = sRef.current;
      if (!cur || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const curId = cur.questionIds[cur.index];
      const curQ = QUESTION_BY_ID[curId];
      const timed = cur.mode === 'exam' || cur.mode === 'quick';
      const isRev = !timed && Boolean(cur.revealed[curId]);

      if (e.key === 'ArrowRight' && cur.index < cur.questionIds.length - 1) {
        commit({ index: cur.index + 1 });
      } else if (e.key === 'ArrowLeft' && cur.index > 0) {
        commit({ index: cur.index - 1 });
      } else if (e.key === 't' || e.key === 'T') {
        setShowTr((v) => !v);
      } else if (curQ && !isRev && /^[1-5]$/.test(e.key)) {
        const pos = Number(e.key) - 1;
        const order = cur.optionOrder[curId] ?? curQ.options.map((_, i) => i);
        const origIdx = order[pos];
        if (origIdx !== undefined) {
          const prevSel = cur.answers[curId] ?? [];
          const nextSel =
            curQ.type === 'multi'
              ? prevSel.includes(origIdx)
                ? prevSel.filter((x) => x !== origIdx)
                : [...prevSel, origIdx]
              : [origIdx];
          commit({ answers: { ...cur.answers, [curId]: nextSel } });
        }
      } else if (e.key === 'Enter') {
        if (!timed && !isRev && (cur.answers[curId]?.length ?? 0) > 0) {
          e.preventDefault();
          check();
        } else if ((timed || isRev) && cur.index < cur.questionIds.length - 1) {
          e.preventDefault();
          commit({ index: cur.index + 1 });
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [check, commit]);

  if (!s) {
    return (
      <div className="page narrow center">
        <h1>Aucune partie en cours</h1>
        <p className="muted">Elle a peut-être été terminée sur l'autre ordinateur.</p>
        <Link className="btn primary" to="/">
          Retour à Aujourd'hui
        </Link>
      </div>
    );
  }

  const answeredCount = s.questionIds.filter((x) => s.answers[x]?.length).length;
  const remaining = s.timeLimitMs ? s.timeLimitMs - s.elapsedMs : null;
  const flagged = s.flagged.includes(id);

  const go = (i: number) => commit({ index: i });
  const askFinish = () => {
    const missing = s.questionIds.length - answeredCount;
    const msg = missing
      ? `Il reste ${missing} question(s) sans réponse. Terminer quand même ?`
      : 'Terminer et voir votre score ?';
    if (window.confirm(msg)) finish();
  };
  const abandon = () => {
    if (!window.confirm('Abandonner cette partie ? Elle ne sera pas enregistrée.')) return;
    finishing.current = true;
    window.clearTimeout(saveTimer.current);
    void saveActive(null);
    nav('/', { replace: true });
  };

  return (
    <div className="session">
      <header className="session-bar">
        <div className="session-left">
          <button
            className="icon-btn"
            onClick={() => {
              flush();
              nav('/');
            }}
            aria-label="Pause"
            title="Pause : la partie est enregistrée, reprenez-la sur n'importe quel ordinateur"
          >
            <Icon name="pause" size={18} />
          </button>
          <span className="session-title">
            <strong>{modeLabel[s.mode]}</strong>
            {s.theme && <span className="muted"> · {themeName(s.theme)}</span>}
          </span>
        </div>
        <div className="session-meta">
          {isSurvival && (
            <span className="hearts" aria-label={`${survivalStats.lives} vies restantes sur 3`}>
              {[0, 1, 2].map((i) => (
                <span key={i} className={i < survivalStats.lives ? 'heart' : 'heart lost'}>
                  <Icon name="heart" size={16} />
                </span>
              ))}
            </span>
          )}
          {(isSurvival || isBlitz) && (
            <span className="chip num">
              {survivalStats.score} juste{survivalStats.score > 1 ? 's' : ''}
            </span>
          )}
          <span className="num muted">
            {s.index + 1}/{s.questionIds.length}
          </span>
          <span
            className={`timer num ${remaining !== null && remaining < 5 * 60_000 ? 'warn' : ''}`}
            title={remaining !== null ? 'Temps restant' : 'Temps écoulé'}
          >
            {formatDuration(remaining !== null ? remaining : s.elapsedMs)}
          </span>
          <label className="lang-select" title="Langue des questions">
            <Icon name="globe" size={16} />
            <select value={lang} onChange={(e) => void setLang(e.target.value as typeof lang)} aria-label="Langue des questions">
              {(['en-hint', 'en', 'both', 'fr'] as const).map((code) => (
                <option key={code} value={code}>
                  {LANG_LABEL[code]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>
      <div className="progressbar" aria-hidden="true">
        <span style={{ width: `${(answeredCount / s.questionIds.length) * 100}%` }} />
      </div>

      <div className="session-body">
        <section key={id} className="card question-card">
          {q ? (
            <QuestionView
              q={q}
              order={s.optionOrder[id] ?? q.options.map((_, i) => i)}
              selected={selected}
              lang={lang}
              reveal={revealed}
              showTranslation={showTr}
              onToggleTranslation={() => setShowTr((v) => !v)}
              onChange={(sel) => commit({ answers: { ...s.answers, [id]: sel } })}
            />
          ) : (
            <p>Question introuvable ({id}).</p>
          )}

          <div className="actions">
            <button className="btn ghost" disabled={s.index === 0} onClick={() => go(s.index - 1)}>
              <Icon name="chevronLeft" size={16} /> Précédente
            </button>
            {isTimedExam && (
              <button
                className={`btn ghost ${flagged ? 'flag-on' : ''}`}
                onClick={() => commit({ flagged: flagged ? s.flagged.filter((x) => x !== id) : [...s.flagged, id] })}
              >
                <Icon name="flag" size={16} /> {flagged ? 'Marquée' : 'Marquer'}
              </button>
            )}
            <span className="spacer" />
            {!isTimedExam && !revealed && (
              <button className="btn primary" disabled={!selected.length} onClick={check}>
                Valider
              </button>
            )}
            {(isTimedExam || revealed) && !last && (
              <button className="btn primary" onClick={() => go(s.index + 1)}>
                Suivante <Icon name="chevronRight" size={16} />
              </button>
            )}
            {(isTimedExam || revealed) && last && (
              <button className="btn primary" onClick={isTimedExam ? askFinish : finish}>
                {survivalOver ? 'Plus de vies : voir le résultat' : 'Terminer'}
              </button>
            )}
          </div>
          <p className="kbd-hint">
            <kbd>1</kbd>–<kbd>4</kbd> répondre · <kbd>Entrée</kbd> valider · <kbd>←</kbd> <kbd>→</kbd> naviguer · <kbd>T</kbd> traduire
          </p>
        </section>

        <aside className="card palette">
          <p className="eyebrow">Questions</p>
          <div className="palette-grid">
            {s.questionIds.map((qid, i) => {
              const answered = Boolean(s.answers[qid]?.length);
              let cls = answered ? 'answered' : '';
              if (!isTimedExam && s.revealed[qid]) cls = isCorrect(QUESTION_BY_ID[qid], s.answers[qid]) ? 'right' : 'wrong';
              if (s.flagged.includes(qid)) cls += ' flagged';
              if (i === s.index) cls += ' current';
              return (
                <button key={qid} className={cls} onClick={() => go(i)} aria-label={`Question ${i + 1}`}>
                  {i + 1}
                </button>
              );
            })}
          </div>
          <p className="muted small num">
            {answeredCount}/{s.questionIds.length} répondue(s){isTimedExam ? ` · ${s.flagged.length} marquée(s)` : ''}
          </p>
          {isTimedExam ? (
            <button className="btn primary block" onClick={askFinish}>
              Terminer l'examen
            </button>
          ) : (
            <button className="btn ghost block" onClick={finish}>
              Terminer maintenant
            </button>
          )}
          <button className="btn link block" onClick={abandon}>
            Abandonner
          </button>
          {s.device !== deviceId && <p className="muted small">Dernière activité sur {s.deviceName}</p>}
        </aside>
      </div>
    </div>
  );
}
