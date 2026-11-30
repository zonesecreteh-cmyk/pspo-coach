import { useMemo, useState } from 'react';
import { QUESTIONS, TRAP_QUESTION_IDS } from '../data/questions';
import { themeName } from '../data/themes';
import { useData } from '../lib/store';
import { useStartSession } from '../lib/useStart';
import QuestionView from '../components/QuestionView';
import { Bi } from '../components/Bi';
import ReviseNav from '../components/ReviseNav';

type Tab = 'favorites' | 'notes' | 'weak' | 'traps' | 'all';

export default function Notebook() {
  const { progress } = useData();
  const start = useStartSession();
  const [tab, setTab] = useState<Tab>('favorites');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const favSet = useMemo(() => new Set(progress.favorites ?? []), [progress.favorites]);
  const trapSet = useMemo(() => new Set(TRAP_QUESTION_IDS), []);

  const counts = useMemo(() => {
    const notes = QUESTIONS.filter((q) => Boolean(progress.notes?.[q.id]?.trim())).length;
    const weak = QUESTIONS.filter((q) => {
      const s = progress.qstats[q.id];
      return s && s.box <= 1;
    }).length;
    return {
      favorites: favSet.size,
      notes,
      weak,
      traps: TRAP_QUESTION_IDS.length,
      all: QUESTIONS.length
    };
  }, [favSet, progress.notes, progress.qstats]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return QUESTIONS.filter((item) => {
      if (tab === 'favorites' && !favSet.has(item.id)) return false;
      if (tab === 'notes' && !progress.notes?.[item.id]?.trim()) return false;
      if (tab === 'weak') {
        const s = progress.qstats[item.id];
        if (!s || s.box > 1) return false;
      }
      if (tab === 'traps' && !trapSet.has(item.id)) return false;
      if (!q) return true;
      const hay = [item.en, item.fr, item.expFr, item.expEn, progress.notes?.[item.id] ?? ''].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [favSet, progress.notes, progress.qstats, query, tab, trapSet]);

  return (
    <div className="page">
      <ReviseNav />
      <header className="page-head row">
        <div>
          <h1>Carnet</h1>
          <p className="lead">Vos favoris et vos notes, et une recherche dans les {QUESTIONS.length} questions.</p>
        </div>
        {list.length > 0 && (
          <button className="btn primary" onClick={() => start({ mode: 'review', ids: list.slice(0, 30).map((x) => x.id) })}>
            S'entraîner sur cette liste ({Math.min(list.length, 30)})
          </button>
        )}
      </header>

      <div className="search-bar">
        <label className="search-field">
          <span className="sr-only">Rechercher dans les questions et vos notes</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher : Definition of Done, EBM, cancel…"
          />
        </label>
        <div className="segmented wrap">
          {([
            ['favorites', `Favoris (${counts.favorites})`],
            ['notes', `Notes (${counts.notes})`],
            ['weak', `À revoir (${counts.weak})`],
            ['traps', `Pièges (${counts.traps})`],
            ['all', `Toutes (${counts.all})`]
          ] as const).map(([k, lbl]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <p className="muted small num result-count">
        {list.length} question(s) trouvée(s){list.length > 40 ? ' (40 premières affichées — affinez la recherche)' : ''}
      </p>

      {list.length === 0 && (
        <div className="card center">
          <p className="muted">
            {tab === 'favorites'
              ? "Aucun favori pour l'instant. Touchez l'étoile d'une question pendant l'entraînement pour la garder ici."
              : tab === 'notes'
                ? 'Aucune note personnelle enregistrée pour le moment.'
                : 'Aucune question ne correspond à ce filtre.'}
          </p>
        </div>
      )}

      {list.slice(0, 40).map((q) => {
        const isOpen = expanded === q.id;
        const note = progress.notes?.[q.id];
        return (
          <section key={q.id} className="card notebook-item">
            <button type="button" className="notebook-head" aria-expanded={isOpen} onClick={() => setExpanded(isOpen ? null : q.id)}>
              <span>
                <span className="eyebrow">{themeName(q.theme)}</span>
                <strong className="block">
                  <Bi en={q.en} fr={q.fr} lang={progress.lang} />
                </strong>
                {note && <span className="small muted block">Note : {note}</span>}
              </span>
              <span className="muted small">{isOpen ? 'Fermer' : 'Voir'}</span>
            </button>

            {isOpen && (
              <div className="notebook-body">
                <QuestionView
                  q={q}
                  order={q.options.map((_, i) => i)}
                  selected={q.correct}
                  lang={progress.lang}
                  reveal
                />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
