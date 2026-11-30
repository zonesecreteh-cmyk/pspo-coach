import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';

const LINKS = [
  ['/lessons', 'Fiches'],
  ['/guide', 'Scrum Guide'],
  ['/flashcards', 'Flashcards'],
  ['/notebook', 'Carnet']
] as const;

/** Sous-navigation commune aux 4 pages de révision (« Où suis-je ? Où puis-je aller ? »). */
export default function ReviseNav() {
  const { pathname } = useLocation();
  return (
    <nav className="subnav" aria-label="Réviser">
      <Link to="/revise" className="subnav-back">
        <Icon name="chevronLeft" size={18} /> Réviser
      </Link>
      <div className="segmented">
        {LINKS.map(([to, label]) => {
          const on = pathname.startsWith(to);
          return (
            <Link key={to} to={to} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined}>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
