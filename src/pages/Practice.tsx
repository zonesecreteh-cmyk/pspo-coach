import { useState } from 'react';
import { Link } from 'react-router-dom';
import { THEMES } from '../data/themes';
import { QUESTIONS, TRAP_QUESTION_IDS } from '../data/questions';
import { useData } from '../lib/store';
import { themeMastery } from '../lib/game';
import { shuffle } from '../lib/quiz';
import { useStartSession } from '../lib/useStart';
import Icon from '../components/Icon';
import type { ThemeId } from '../types';

/** S'entraîner — correction immédiate. Le chemin courant d'abord (thèmes), les options avancées un niveau plus bas. */
export default function Practice() {
  const { progress } = useData();
  const start = useStartSession();
  const [count, setCount] = useState(10);
  const [picked, setPicked] = useState<ThemeId[]>([]);

  const rows = THEMES.map((t) => ({ t, m: themeMastery(progress, t.id) }));
  const favCount = progress.favorites?.length ?? 0;

  const launchCustom = () => {
    const allowed = picked.length ? new Set(picked) : null;
    const pool = QUESTIONS.filter((q) => !allowed || allowed.has(q.theme));
    const weak = shuffle(pool.filter((q) => (progress.qstats[q.id]?.box ?? 0) < 3));
    const strong = shuffle(pool.filter((q) => (progress.qstats[q.id]?.box ?? 0) >= 3));
    const ids = [...weak, ...strong].slice(0, count || undefined).map((q) => q.id);
    if (ids.length) start({ mode: 'practice', ids });
  };

  return (
    <div className="page">
      <header className="page-head row">
        <div>
          <h1>S'entraîner</h1>
          <p className="lead">Correction et explication après chaque réponse.</p>
        </div>
        <div className="segmented" role="group" aria-label="Nombre de questions">
          {[10, 20, 0].map((n) => (
            <button key={n} className={count === n ? 'on' : ''} onClick={() => setCount(n)} aria-pressed={count === n}>
              {n ? `${n} questions` : 'Toutes'}
            </button>
          ))}
        </div>
      </header>

      <section className="list-card" aria-label="Thèmes">
        {rows.map(({ t, m }) => (
          <button key={t.id} className="list-row" onClick={() => start({ mode: 'practice', theme: t.id, count: count || undefined })}>
            <span className="row-main">
              <strong>{t.fr}</strong>
              <span className="muted small" lang="en">
                {t.en}
              </span>
            </span>
            <span className="row-meter">
              <span className={`meter ${m.pct >= 80 ? 'good' : ''}`}>
                <span style={{ width: `${m.pct}%` }} />
              </span>
              <span className="muted small num">
                {m.mastered}/{m.total}
              </span>
            </span>
            <Icon name="chevronRight" size={18} className="row-chevron" />
          </button>
        ))}
      </section>

      <div className="quick-actions">
        <button className="btn tinted" onClick={() => start({ mode: 'practice', theme: null, count: count || undefined })}>
          <Icon name="shuffle" size={16} /> Tous les thèmes mélangés
        </button>
        <button className="btn tinted" onClick={() => start({ mode: 'review', ids: shuffle(TRAP_QUESTION_IDS) })}>
          <Icon name="alert" size={16} /> Pièges d'examen ({TRAP_QUESTION_IDS.length})
        </button>
        {favCount > 0 && (
          <button className="btn tinted" onClick={() => start({ mode: 'review', ids: progress.favorites })}>
            <Icon name="star" size={16} /> Mes favoris ({favCount})
          </button>
        )}
      </div>

      <details className="card disclosure">
        <summary>
          <span>
            <strong>Composer ma séance</strong>
            <span className="muted small">Plusieurs thèmes, questions non maîtrisées en priorité</span>
          </span>
          <Icon name="chevronRight" size={18} className="disclosure-chevron" />
        </summary>
        <div className="chips" role="group" aria-label="Thèmes de la séance">
          {THEMES.map((t) => {
            const on = picked.includes(t.id);
            return (
              <button
                key={t.id}
                className={`chip-toggle ${on ? 'on' : ''}`}
                aria-pressed={on}
                onClick={() => setPicked((cur) => (on ? cur.filter((x) => x !== t.id) : [...cur, t.id]))}
              >
                {t.short}
              </button>
            );
          })}
        </div>
        <button className="btn primary" onClick={launchCustom}>
          Lancer ({picked.length ? `${picked.length} thème${picked.length > 1 ? 's' : ''}` : 'tous les thèmes'}, {count || 'toutes les'} questions)
        </button>
      </details>

      <h2 className="section-title">Défis</h2>
      <p className="muted section-sub">Pour varier le rythme. Ils comptent dans la séance du jour.</p>
      <div className="grid-2">
        <button className="card challenge" onClick={() => start({ mode: 'survival' })}>
          <span className="challenge-icon tone-red">
            <Icon name="heart" size={20} />
          </span>
          <span>
            <strong>Survie</strong>
            <span className="muted small">Trois erreurs et c'est fini.</span>
          </span>
          <span className="record num">
            <span className="muted small">Record</span> {progress.bestSurvival ?? 0}
          </span>
        </button>
        <button className="card challenge" onClick={() => start({ mode: 'blitz' })}>
          <span className="challenge-icon tone-orange">
            <Icon name="bolt" size={20} />
          </span>
          <span>
            <strong>Blitz</strong>
            <span className="muted small">Un maximum de bonnes réponses en 3 minutes.</span>
          </span>
          <span className="record num">
            <span className="muted small">Record</span> {progress.bestBlitz ?? 0}
          </span>
        </button>
      </div>

      <p className="muted small footnote">
        Besoin de revoir le cours avant ? <Link to="/revise">Fiches, Scrum Guide et flashcards</Link>.
      </p>
    </div>
  );
}
