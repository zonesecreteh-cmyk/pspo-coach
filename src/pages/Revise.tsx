import { Link } from 'react-router-dom';
import { THEMES } from '../data/themes';
import { LESSONS } from '../data/lessons';
import { QUESTIONS } from '../data/questions';
import { useData } from '../lib/store';
import Icon, { type IconName } from '../components/Icon';

/** Réviser — tout le contenu de cours au même endroit. */
export default function Revise() {
  const { progress } = useData();
  const read = Object.keys(progress.lessonsRead).length;
  const terms = LESSONS.reduce((n, l) => n + l.glossary.length, 0);
  const known = progress.flashcardsMastered?.length ?? 0;
  const notes = Object.values(progress.notes ?? {}).filter((n) => n.trim()).length;
  const favs = progress.favorites?.length ?? 0;

  const items: { to: string; icon: IconName; title: string; desc: string; meta: string }[] = [
    { to: '/lessons', icon: 'book', title: 'Fiches de cours', desc: "L'essentiel de chaque thème, les pièges et le vocabulaire.", meta: `${read}/${THEMES.length} lues` },
    { to: '/guide', icon: 'search', title: 'Scrum Guide 2020', desc: 'Le texte de référence, en anglais et en français, avec recherche.', meta: 'Hors-ligne' },
    { to: '/flashcards', icon: 'cards', title: 'Flashcards', desc: "Le vocabulaire anglais officiel de l'examen.", meta: `${known}/${terms} connus` },
    { to: '/notebook', icon: 'note', title: 'Carnet', desc: 'Vos favoris, vos notes et une recherche dans toutes les questions.', meta: `${favs} favoris · ${notes} notes · ${QUESTIONS.length} questions` }
  ];

  return (
    <div className="page">
      <header className="page-head">
        <h1>Réviser</h1>
        <p className="lead">Le cours, à lire avant ou après l'entraînement.</p>
      </header>
      <div className="grid-2">
        {items.map((it) => (
          <Link key={it.to} to={it.to} className="card nav-card">
            <span className="nav-card-icon">
              <Icon name={it.icon} size={22} />
            </span>
            <span className="nav-card-body">
              <strong>{it.title}</strong>
              <span className="muted">{it.desc}</span>
              <span className="muted small num">{it.meta}</span>
            </span>
            <Icon name="chevronRight" size={18} className="row-chevron" />
          </Link>
        ))}
      </div>
    </div>
  );
}
