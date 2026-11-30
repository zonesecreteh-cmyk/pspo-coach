import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EXAM, QUICK_EXAM } from '../data/themes';
import { useStartSession } from '../lib/useStart';
import { useData } from '../lib/store';
import { computeReadiness } from '../lib/game';
import { formatDuration, modeLabel } from '../lib/quiz';
import Icon from '../components/Icon';

/** Examens — conditions réelles, correction à la fin uniquement. */
export default function ExamStart() {
  const start = useStartSession();
  const { setLang, attempts, progress } = useData();
  const [strictEn, setStrictEn] = useState(progress.lang === 'en');
  const readiness = computeReadiness(progress, attempts);
  const recent = attempts.filter((a) => a.mode === 'exam' || a.mode === 'quick').slice(0, 5);

  const launch = async (mode: 'exam' | 'quick') => {
    if (strictEn) await setLang('en');
    start({ mode });
  };

  return (
    <div className="page">
      <header className="page-head">
        <h1>Examens</h1>
        <p className="lead">Comme le jour J : chronomètre, pas de correction avant la fin, seuil de {EXAM.passPct} %.</p>
      </header>

      <div className="grid-2">
        <section className="card exam-card">
          <span className="eyebrow">Examen blanc</span>
          <h2>Conditions réelles PSPO I</h2>
          <dl className="facts-grid">
            <div>
              <dt>Questions</dt>
              <dd className="num">{EXAM.questions}</dd>
            </div>
            <div>
              <dt>Durée</dt>
              <dd className="num">{EXAM.minutes} min</dd>
            </div>
            <div>
              <dt>Seuil</dt>
              <dd className="num">{EXAM.passPct} %</dd>
            </div>
          </dl>
          <p className="muted small">C'est cet examen qui compte pour le Product Goal : {readiness.goalExams}/3 à 90 % ou plus.</p>
          <button className="btn primary lg block" onClick={() => void launch('exam')}>
            Commencer l'examen blanc
          </button>
        </section>

        <section className="card exam-card">
          <span className="eyebrow">Examen rapide</span>
          <h2>Format court, même rythme</h2>
          <dl className="facts-grid">
            <div>
              <dt>Questions</dt>
              <dd className="num">{QUICK_EXAM.questions}</dd>
            </div>
            <div>
              <dt>Durée</dt>
              <dd className="num">{QUICK_EXAM.minutes} min</dd>
            </div>
            <div>
              <dt>Seuil</dt>
              <dd className="num">{QUICK_EXAM.passPct} %</dd>
            </div>
          </dl>
          <p className="muted small">Idéal sur le portable, ou pour garder le rythme entre deux examens blancs.</p>
          <button className="btn tinted lg block" onClick={() => void launch('quick')}>
            Commencer l'examen rapide
          </button>
        </section>
      </div>

      <label className="card toggle-row">
        <span>
          <strong>Anglais uniquement</strong>
          <span className="muted small">Comme à l'examen officiel. Vous pourrez revenir au bilingue dans les réglages.</span>
        </span>
        <input type="checkbox" className="switch" checked={strictEn} onChange={(e) => setStrictEn(e.target.checked)} />
      </label>

      {recent.length > 0 && (
        <>
          <h2 className="section-title">Derniers examens</h2>
          <section className="list-card">
            {recent.map((a) => (
              <Link key={a.id} to={`/results/${a.id}`} className="list-row">
                <span className="row-main">
                  <strong>{modeLabel[a.mode]}</strong>
                  <span className="muted small">
                    {new Date(a.finishedAt).toLocaleDateString('fr-FR')} · {formatDuration(a.durationMs)}
                  </span>
                </span>
                <span className={`score-pill ${a.scorePct >= 90 ? 'good' : a.passed ? 'ok' : 'bad'}`}>{a.scorePct} %</span>
                <Icon name="chevronRight" size={18} className="row-chevron" />
              </Link>
            ))}
          </section>
        </>
      )}

      <section className="card subtle">
        <h2>Avant de vous inscrire</h2>
        <p className="muted small">
          Une fois le Product Goal atteint, validez-le avec les évaluations gratuites de Scrum.org, rédigées avec d'autres formulations.
        </p>
        <div className="quick-actions">
          <a className="btn tinted sm" href="https://www.scrum.org/open-assessments/product-owner-open" target="_blank" rel="noreferrer">
            Product Owner Open <Icon name="external" size={14} />
          </a>
          <a className="btn tinted sm" href="https://www.scrum.org/open-assessments/scrum-open" target="_blank" rel="noreferrer">
            Scrum Open <Icon name="external" size={14} />
          </a>
        </div>
      </section>
    </div>
  );
}
