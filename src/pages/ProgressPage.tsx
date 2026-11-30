import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../lib/store';
import { formatDuration, modeLabel } from '../lib/quiz';
import { computeMilestones, computeReadiness, getStreak, READY_PCT, themeMastery } from '../lib/game';
import { computeDashboardMetrics } from '../lib/analytics';
import { useStartSession } from '../lib/useStart';
import { EXAM, THEMES } from '../data/themes';
import Icon from '../components/Icon';
import Ring from '../components/Ring';
import type { Attempt } from '../types';

function ScoreChart({ list }: { list: Attempt[] }) {
  const ordered = [...list].reverse().slice(-12);
  if (ordered.length < 2) {
    return <p className="muted small empty">Votre courbe apparaîtra après deux examens.</p>;
  }
  const W = 560;
  const H = 180;
  const px = 28;
  const py = 18;
  const x = (i: number) => px + (i / (ordered.length - 1)) * (W - px * 2);
  const y = (pct: number) => H - py - (pct / 100) * (H - py * 2);
  const pts = ordered.map((a, i) => `${x(i)},${y(a.scorePct)}`).join(' ');
  return (
    <svg className="score-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Évolution des scores d'examen">
      {[EXAM.passPct, READY_PCT].map((v) => (
        <g key={v}>
          <line x1={px} x2={W - px} y1={y(v)} y2={y(v)} className={v === READY_PCT ? 'line-goal' : 'line-pass'} />
          <text x={W - px + 4} y={y(v) + 4} className="chart-label">
            {v}
          </text>
        </g>
      ))}
      <polyline points={pts} className="line-score" />
      {ordered.map((a, i) => (
        <circle key={a.id} cx={x(i)} cy={y(a.scorePct)} r="4.5" className={a.scorePct >= READY_PCT ? 'dot good' : a.passed ? 'dot' : 'dot bad'}>
          <title>
            {modeLabel[a.mode]} · {new Date(a.finishedAt).toLocaleDateString('fr-FR')} : {a.scorePct} %
          </title>
        </circle>
      ))}
    </svg>
  );
}

export default function ProgressPage() {
  const { attempts, progress } = useData();
  const start = useStartSession();
  const [showAll, setShowAll] = useState(false);

  const r = computeReadiness(progress, attempts);
  const milestones = computeMilestones(progress, attempts);
  const doneCount = milestones.filter((m) => m.done).length;
  const nextIdx = milestones.findIndex((m) => !m.done);
  const streak = getStreak(progress);
  const metrics = computeDashboardMetrics(progress, attempts);
  const timed = attempts.filter((a) => a.mode === 'exam' || a.mode === 'quick');
  const themes = THEMES.map((t) => ({ t, m: themeMastery(progress, t.id) })).sort((a, b) => a.m.pct - b.m.pct);
  const history = showAll ? attempts : attempts.slice(0, 8);

  return (
    <div className="page">
      <header className="page-head">
        <h1>Progression</h1>
        <p className="lead">Ce qui compte pour l'examen, et rien d'autre.</p>
      </header>

      <section className="card readiness-detail">
        <Ring pct={r.score} size={148} stroke={13} tone={r.goalMet ? 'good' : 'accent'}>
          <span className="ring-num">{r.score}</span>
          <span className="ring-of">sur 100</span>
        </Ring>
        <div className="readiness-text">
          <p className="eyebrow">Indice de préparation</p>
          <h2>{r.tier.name}</h2>
          <p className="muted">{r.tier.hint}</p>
          <dl className="breakdown">
            <div>
              <dt>Questions vues</dt>
              <dd className="num">{r.coverage} %</dd>
              <span className="weight">20 %</span>
            </div>
            <div>
              <dt>Questions maîtrisées</dt>
              <dd className="num">{r.mastery} %</dd>
              <span className="weight">40 %</span>
            </div>
            <div>
              <dt>3 derniers examens</dt>
              <dd className="num">{r.examCount ? `${r.examAvg} %` : '—'}</dd>
              <span className="weight">40 %</span>
            </div>
          </dl>
          {r.nextTier && <p className="small muted">Prochain palier : {r.nextTier.name} à {r.nextTier.min} points.</p>}
        </div>
      </section>

      <section className="card">
        <div className="card-head">
          <h2>Jalons</h2>
          <span className="muted small num">
            {doneCount}/{milestones.length}
          </span>
        </div>
        <ol className="milestones">
          {milestones.map((m, i) => (
            <li key={m.id} className={m.done ? 'done' : i === nextIdx ? 'next' : ''}>
              <span className="ms-dot">{m.done ? <Icon name="check" size={14} /> : i + 1}</span>
              <span className="ms-body">
                <strong>{m.title}</strong>
                <span className="muted small">{m.desc}</span>
                {i === nextIdx && m.target > 1 && (
                  <span className="meter thin">
                    <span style={{ width: `${(m.current / m.target) * 100}%` }} />
                  </span>
                )}
              </span>
              <span className="muted small num">
                {m.current}/{m.target}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <div className="card-head">
          <h2>Maîtrise par thème</h2>
          <span className="muted small">Du plus faible au plus solide</span>
        </div>
        <div className="list-plain">
          {themes.map(({ t, m }) => (
            <div key={t.id} className="theme-line">
              <span className="theme-name">
                <strong>{t.short}</strong>
                <span className="muted small num">
                  {m.mastered}/{m.total} · {m.accuracy !== null ? `${m.accuracy} % justes` : 'pas commencé'}
                </span>
              </span>
              <span className={`meter ${m.pct >= 80 ? 'good' : ''}`}>
                <span style={{ width: `${m.pct}%` }} />
              </span>
              <button className="btn tinted sm" onClick={() => start({ mode: 'practice', theme: t.id, count: 10 })}>
                S'entraîner
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className="grid-2">
        <section className="card">
          <div className="card-head">
            <h2>Scores d'examen</h2>
            <span className="legend small">
              <span className="lg-pass" /> {EXAM.passPct} % <span className="lg-goal" /> {READY_PCT} %
            </span>
          </div>
          <ScoreChart list={timed} />
        </section>
        <section className="card">
          <h2>Régularité</h2>
          <dl className="stat-list">
            <div>
              <dt>Série en cours</dt>
              <dd className="num">
                {streak.count} j <span className="muted small">(record {streak.best})</span>
              </dd>
            </div>
            <div>
              <dt>Questions répondues</dt>
              <dd className="num">{metrics.totalAnswered}</dd>
            </div>
            <div>
              <dt>Taux de bonnes réponses</dt>
              <dd className="num">{metrics.overallAccuracy !== null ? `${metrics.overallAccuracy} %` : '—'}</dd>
            </div>
            <div>
              <dt>Rythme moyen</dt>
              <dd className="num">
                {metrics.avgSecPerQuestion !== null ? `${metrics.avgSecPerQuestion} s` : '—'} <span className="muted small">(examen : 45 s)</span>
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <section className="card">
        <h2>Historique</h2>
        {attempts.length === 0 ? (
          <p className="muted">Aucune séance terminée pour l'instant.</p>
        ) : (
          <div className="list-plain">
            {history.map((a) => (
              <Link key={a.id} to={`/results/${a.id}`} className="history-row">
                <span className="row-main">
                  <strong>{modeLabel[a.mode]}</strong>
                  <span className="muted small">
                    {new Date(a.finishedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} · {a.total} q · {formatDuration(a.durationMs)}
                  </span>
                </span>
                <span className={`score-pill ${a.scorePct >= READY_PCT ? 'good' : a.passed ? 'ok' : 'bad'}`}>{a.scorePct} %</span>
                <Icon name="chevronRight" size={16} className="row-chevron" />
              </Link>
            ))}
          </div>
        )}
        {attempts.length > 8 && (
          <button className="btn plain" onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'Afficher moins' : `Tout afficher (${attempts.length})`}
          </button>
        )}
      </section>
    </div>
  );
}
