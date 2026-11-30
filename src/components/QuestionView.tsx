import { useEffect, useState } from 'react';
import type { Lang, Question } from '../types';
import { Bi } from './Bi';
import { isCorrect } from '../lib/quiz';
import Icon from './Icon';
import { useData } from '../lib/store';

interface Props {
  q: Question;
  order: number[];
  selected: number[];
  lang: Lang;
  /** Affiche la correction (bonnes / mauvaises réponses + explication). */
  reveal: boolean;
  /** En mode 'en-hint', permet d'afficher la traduction FR à la demande. */
  showTranslation?: boolean;
  onToggleTranslation?: () => void;
  onChange?: (sel: number[]) => void;
}

const CHOOSE: Record<number, [string, string]> = {
  2: ['Choose two', 'Choisissez-en deux'],
  3: ['Choose three', 'Choisissez-en trois'],
  4: ['Choose four', 'Choisissez-en quatre']
};

export default function QuestionView({
  q,
  order,
  selected,
  lang,
  reveal,
  showTranslation = false,
  onToggleTranslation,
  onChange
}: Props) {
  const { progress, toggleFavorite, setNote } = useData();
  const isFav = Boolean(progress.favorites?.includes(q.id));
  const savedNote = progress.notes?.[q.id] ?? '';
  const [noteOpen, setNoteOpen] = useState(Boolean(savedNote));
  const [draft, setDraft] = useState(savedNote);
  const [localTr, setLocalTr] = useState(false);

  useEffect(() => {
    setDraft(savedNote);
    setNoteOpen(Boolean(savedNote));
    setLocalTr(false);
  }, [q.id, savedNote]);

  const trVisible = onToggleTranslation ? showTranslation : localTr;
  const toggleTr = () => {
    if (onToggleTranslation) onToggleTranslation();
    else setLocalTr((v) => !v);
  };

  const multi = q.type === 'multi';
  const toggle = (i: number) => {
    if (!onChange || reveal) return;
    if (!multi) return onChange([i]);
    onChange(selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i]);
  };
  const ok = isCorrect(q, selected);
  // L'énoncé contient déjà « (choose three) » : on n'affiche le rappel que s'il manque.
  const hint = multi && !/\(choose/i.test(q.en) ? CHOOSE[q.correct.length] : null;
  const showFrExp = lang === 'fr' || lang === 'both' || (lang === 'en-hint' && (trVisible || reveal));

  const onSaveNote = () => {
    void setNote(q.id, draft.trim());
  };

  return (
    <div className="question">
      <div className="q-head">
        <Bi as="h2" en={q.en} fr={q.fr} lang={lang} showHint={trVisible} />
        <div className="q-head-actions">
          {lang === 'en-hint' && (
            <button
              type="button"
              className={`tr-btn ${trVisible ? 'on' : ''}`}
              onClick={toggleTr}
              title="Afficher / masquer la traduction française (touche T)"
              aria-pressed={trVisible}
            >
              <Icon name="globe" size={15} /> {trVisible ? 'Masquer FR' : 'FR'}
            </button>
          )}
          <button
            type="button"
            className={`fav-btn ${isFav ? 'on' : ''}`}
            onClick={() => void toggleFavorite(q.id)}
            title={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            aria-pressed={isFav}
          >
            <Icon name="star" size={18} />
          </button>
        </div>
      </div>
      {hint && (
        <p className="hint">
          {lang === 'fr'
            ? `${hint[1]} · plusieurs réponses`
            : lang === 'both' || (lang === 'en-hint' && trVisible)
              ? `${hint[1]} (${hint[0]})`
              : `${hint[0]} · multiple answers`}
        </p>
      )}
      <div className="options" role={multi ? 'group' : 'radiogroup'}>
        {order.map((i, pos) => {
          const opt = q.options[i];
          const chosen = selected.includes(i);
          const good = q.correct.includes(i);
          const cls = ['option', chosen ? 'chosen' : '', reveal && good ? 'good' : '', reveal && chosen && !good ? 'bad' : '']
            .filter(Boolean)
            .join(' ');
          return (
            <button
              key={i}
              type="button"
              className={cls}
              role={multi ? 'checkbox' : 'radio'}
              aria-checked={chosen}
              disabled={reveal || !onChange}
              onClick={() => toggle(i)}
            >
              <span className={`mark ${multi ? 'square' : ''}`}>{String.fromCharCode(65 + pos)}</span>
              <Bi en={opt.en} fr={opt.fr} lang={lang} showHint={trVisible} />
            </button>
          );
        })}
      </div>
      {reveal && (
        <>
          <div className={`explain ${ok ? 'ok' : 'ko'}`}>
            <strong className="explain-title">
              <Icon name={ok ? 'check' : 'x'} size={16} /> {ok ? 'Bonne réponse' : selected.length ? 'Mauvaise réponse' : 'Sans réponse'}
            </strong>
            {showFrExp && <p>{q.expFr}</p>}
            {lang !== 'fr' && (
              <p lang="en" className={showFrExp ? 'tr' : ''}>
                {q.expEn}
              </p>
            )}
            {q.ref && <p className="ref">Source : {q.ref}</p>}
          </div>

          <div className="q-note-box">
            {!noteOpen ? (
              <button type="button" className="btn link sm" onClick={() => setNoteOpen(true)}>
                <Icon name="note" size={15} /> Ajouter une note
              </button>
            ) : (
              <label className="field">
                <span className="small muted">Ma note</span>
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={onSaveNote}
                  placeholder="Astuce mémo, piège à retenir…"
                />
              </label>
            )}
          </div>
        </>
      )}
    </div>
  );
}
