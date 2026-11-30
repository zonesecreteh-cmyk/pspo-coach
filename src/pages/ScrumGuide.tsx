import { useMemo, useState } from 'react';
import ReviseNav from '../components/ReviseNav';
import { SCRUM_GUIDE_SECTIONS } from '../data/scrumGuide';
import { useData } from '../lib/store';

export default function ScrumGuide() {
  const { progress, setLang } = useData();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('all');
  const lang = progress.lang;

  const categories = ['all', 'Fondations', 'Équipe', 'Événements', 'Artefacts'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCRUM_GUIDE_SECTIONS.filter((s) => {
      if (cat !== 'all' && s.category !== cat) return false;
      if (!q) return true;
      const hay = [s.titleEn, s.titleFr, ...s.bodyEn, ...s.bodyFr].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [query, cat]);

  return (
    <div className="page narrow">
      <ReviseNav />
      <header className="page-head row">
        <div>
          <h1>Scrum Guide 2020</h1>
          <p className="lead">Le texte de référence de l'examen, consultable sans connexion.</p>
        </div>
        <div className="segmented" role="group" aria-label="Langue du guide">
          {([
            ['fr', 'Français'],
            ['both', 'EN + FR'],
            ['en', 'English']
          ] as const).map(([code, lbl]) => (
            <button
              key={code}
              type="button"
              className={(lang === 'en-hint' ? 'both' : lang) === code ? 'on' : ''}
              onClick={() => void setLang(code)}
            >
              {lbl}
            </button>
          ))}
        </div>
      </header>

      <div className="search-bar">
        <label className="search-field">
          <span className="sr-only">Rechercher dans le Scrum Guide</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher : Product Goal, timebox, cancel…"
          />
        </label>
        <div className="segmented wrap">
          {categories.map((c) => (
            <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>
              {c === 'all' ? 'Tout' : c}
            </button>
          ))}
        </div>
      </div>

      <p className="muted small num result-count">
        {filtered.length} section(s) affichée(s) sur {SCRUM_GUIDE_SECTIONS.length}
      </p>

      {filtered.length === 0 && (
        <div className="card center">
          <p className="muted">Aucun passage ne correspond à « {query} ».</p>
        </div>
      )}

      {filtered.map((s) => {
        const showEn = lang !== 'fr';
        const showFr = lang !== 'en';
        return (
          <article key={s.id} className="card">
            <p className="eyebrow">{s.category}</p>
            <h2>
              {showEn && <span lang="en">{s.titleEn}</span>}
              {showEn && showFr && <span className="tr">{s.titleFr}</span>}
              {!showEn && showFr && <span>{s.titleFr}</span>}
            </h2>
            {showEn &&
              s.bodyEn.map((p, i) => (
                <p key={`en-${i}`} lang="en">
                  {p}
                </p>
              ))}
            {showFr &&
              s.bodyFr.map((p, i) => (
                <p key={`fr-${i}`} className={showEn ? 'tr' : ''}>
                  {p}
                </p>
              ))}
          </article>
        );
      })}

      <p className="muted small footnote">
        Source : Ken Schwaber &amp; Jeff Sutherland,{' '}
        <a href="https://scrumguides.org/scrum-guide.html" target="_blank" rel="noreferrer">
          The Scrum Guide (November 2020)
        </a>{' '}
        — Licence Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0).
      </p>
    </div>
  );
}
