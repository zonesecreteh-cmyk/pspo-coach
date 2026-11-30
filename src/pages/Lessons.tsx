import { Link } from 'react-router-dom';
import { THEMES } from '../data/themes';
import { LESSON_BY_THEME } from '../data/lessons';
import { useData } from '../lib/store';
import Icon from '../components/Icon';
import ReviseNav from '../components/ReviseNav';

export default function Lessons() {
  const { progress } = useData();
  const read = Object.keys(progress.lessonsRead).length;
  return (
    <div className="page">
      <ReviseNav />
      <header className="page-head">
        <h1>Fiches de cours</h1>
        <p className="lead">
          {read}/{THEMES.length} fiches lues. Chacune tient en 5 minutes : points clés, pièges d'examen, vocabulaire.
        </p>
      </header>
      <section className="list-card">
        {THEMES.map((t) => {
          const isRead = Boolean(progress.lessonsRead[t.id]);
          return (
            <Link key={t.id} to={`/lessons/${t.id}`} className="list-row">
              <span className={`read-dot ${isRead ? 'on' : ''}`} aria-label={isRead ? 'Lue' : 'Non lue'}>
                {isRead && <Icon name="check" size={12} />}
              </span>
              <span className="row-main">
                <strong>{t.fr}</strong>
                <span className="muted small clamp-1">{LESSON_BY_THEME[t.id].summary}</span>
              </span>
              <Icon name="chevronRight" size={18} className="row-chevron" />
            </Link>
          );
        })}
      </section>
    </div>
  );
}
