import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useData } from '../lib/store';
import { formatDuration, isCorrect, modeLabel } from '../lib/quiz';
import { computeReadiness, READY_PCT } from '../lib/game';
import { useStartSession } from '../lib/useStart';
import { QUESTION_BY_ID } from '../data/questions';
import { EXAM, THEMES, themeName } from '../data/themes';
import QuestionView from '../components/QuestionView';
import Confetti from '../components/Confetti';
import Icon from '../components/Icon';

export default function Results() {
  const { id } = useParams();
  const { attempts, progress } = useData();
  const start = useStartSession();
  const [onlyWrong, setOnlyWrong] = useState(true);
  const a = attempts.find((x) => x.id === id);

  if (!a) return <div className="page center muted">Chargement du résultat…</div>;

  const wrongIds = a.questionIds.filter((qid) => QUESTION_BY_ID[qid] && !isCorrect(QUESTION_BY_ID[qid], a.answers[qid]));
  const shown = onlyWrong ? wrongIds : a.questionIds;
  const isTimed = a.mode === 'exam' || a.mode === 'quick';
  const isChallenge = a.mode === 'survival' || a.mode === 'blitz';
  const secPerQ = a.total ? Math.round(a.durationMs / 1000 / a.total) : null;
  const readiness = computeReadiness(progress, attempts);
  // Célébration réservée aux moments qui comptent : un examen chronométré réussi.
  const celebrate = isTimed && a.passed;

  const verdict = isChallenge
    ? `${a.correct} bonne${a.correct > 1 ? 's' : ''} réponse${a.correct > 1 ? 's' : ''}`
    : isTimed
      ? a.scorePct >= READY_PCT
        ? 'Réussi, au niveau du Product Goal'
        : a.passed
          ? 'Réussi'
          : `Pas encore : il faut ${EXAM.passPct} %`
      : a.passed
        ? 'Très bien'
        : 'À retravailler';

  return (
    <div className="page">
      <Confetti fire={celebrate} />
      <header className="page-head">
        <p className="eyebrow">
          {modeLabel[a.mode]}
          {a.theme ? ` · ${themeName(a.theme)}` : ''} · {new Date(a.finishedAt).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })}
        </p>
      </header>

      <section className={`card result-hero ${a.passed ? 'pass' : 'fail'}`}>
        <div>
          <span className="score-xl num">{isChallenge ? a.correct : `${a.scorePct} %`}</span>
          <h1 className="verdict">{verdict}</h1>
          <p className="muted num">
            {a.correct}/{a.total} justes · {formatDuration(a.durationMs)}
            {secPerQ !== null && !isChallenge ? ` · ${secPerQ} s par question` : ''}
          </p>
        </div>
        <div className="result-side">
          <span className="eyebrow">Indice de préparation</span>
          <span className="num big">{readiness.score}</span>
          <span className="muted small">{readiness.tier.name}</span>
        </div>
      </section>

      <div className="quick-actions">
        {wrongIds.length > 0 && (
          <button className="btn primary" onClick={() => start({ mode: 'review', ids: wrongIds })}>
            Revoir mes {wrongIds.length} erreur{wrongIds.length > 1 ? 's' : ''}
          </button>
        )}
        <Link className="btn tinted" to="/">
          Retour à Aujourd'hui
        </Link>
        <Link className="btn plain" to="/progress">
          Progression <Icon name="chevronRight" size={16} />
        </Link>
      </div>

      {Object.keys(a.byTheme).length > 1 && (
        <section className="card">
          <h2>Par thème</h2>
          <div className="list-plain">
            {THEMES.filter((t) => a.byTheme[t.id]).map((t) => {
              const v = a.byTheme[t.id]!;
              const pct = Math.round((v.correct / v.total) * 100);
              return (
                <div key={t.id} className="theme-line compact">
                  <span className="theme-name">
                    <strong>{t.short}</strong>
                  </span>
                  <span className={`meter ${pct >= EXAM.passPct ? 'good' : pct < 60 ? 'bad' : ''}`}>
                    <span style={{ width: `${pct}%` }} />
                  </span>
                  <span className="small num muted">
                    {v.correct}/{v.total}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="card-head spaced">
        <h2>Correction</h2>
        <div className="segmented" role="group" aria-label="Filtre">
          <button className={onlyWrong ? 'on' : ''} onClick={() => setOnlyWrong(true)}>
            Erreurs ({wrongIds.length})
          </button>
          <button className={!onlyWrong ? 'on' : ''} onClick={() => setOnlyWrong(false)}>
            Toutes ({a.questionIds.length})
          </button>
        </div>
      </div>
      {shown.length === 0 && <p className="muted">Aucune erreur. Sans-faute.</p>}
      {shown.map((qid) => {
        const q = QUESTION_BY_ID[qid];
        if (!q) return null;
        return (
          <section key={qid} className="card">
            <p className="eyebrow">
              Question {a.questionIds.indexOf(qid) + 1} · {themeName(q.theme)}
            </p>
            <QuestionView q={q} order={q.options.map((_, i) => i)} selected={a.answers[qid] ?? []} lang={progress.lang} reveal />
          </section>
        );
      })}
    </div>
  );
}
