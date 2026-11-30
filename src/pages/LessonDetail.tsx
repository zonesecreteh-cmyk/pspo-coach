import { Link, Navigate, useParams } from 'react-router-dom';
import { THEMES } from '../data/themes';
import { LESSON_BY_THEME } from '../data/lessons';
import { useData } from '../lib/store';
import { useStartSession } from '../lib/useStart';
import Icon from '../components/Icon';
import type { ThemeId } from '../types';

export default function LessonDetail() {
  const { theme } = useParams();
  const { progress, markLesson } = useData();
  const start = useStartSession();
  const idx = THEMES.findIndex((x) => x.id === theme);
  const t = THEMES[idx];
  if (!t) return <Navigate to="/lessons" replace />;
  const l = LESSON_BY_THEME[t.id as ThemeId];
  const isRead = Boolean(progress.lessonsRead[t.id]);
  const nextTheme = THEMES[idx + 1];

  return (
    <div className="page narrow">
      <Link to="/lessons" className="subnav-back">
        <Icon name="chevronLeft" size={18} /> Fiches
      </Link>
      <header className="page-head">
        <p className="eyebrow" lang="en">
          Thème {t.chapter} · {t.en}
        </p>
        <h1>{t.fr}</h1>
        <p className="lead">{l.summary}</p>
      </header>

      <section className="card">
        <h2>À retenir</h2>
        <ul className="points">
          {l.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="card callout">
        <h2>
          <Icon name="alert" size={18} /> Pièges fréquents à l'examen
        </h2>
        <ul className="points">
          {l.traps.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>Vocabulaire anglais</h2>
        <table className="glossary">
          <tbody>
            {l.glossary.map(([en, fr]) => (
              <tr key={en}>
                <td lang="en">{en}</td>
                <td>{fr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="actions">
        <button className={`btn ${isRead ? 'plain' : 'tinted'}`} disabled={isRead} onClick={() => void markLesson(t.id)}>
          {isRead ? (
            <>
              <Icon name="check" size={16} /> Fiche lue
            </>
          ) : (
            'Marquer comme lue'
          )}
        </button>
        <span className="spacer" />
        <button className="btn primary" onClick={() => start({ mode: 'practice', theme: t.id, count: 10 })}>
          10 questions sur ce thème
        </button>
      </div>
      {nextTheme && (
        <Link to={`/lessons/${nextTheme.id}`} className="next-step standalone">
          <span className="next-label">Fiche suivante</span>
          <span className="next-body">
            <strong>{nextTheme.fr}</strong>
          </span>
          <Icon name="chevronRight" size={18} />
        </Link>
      )}
    </div>
  );
}
