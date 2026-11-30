import { useMemo, useState } from 'react';
import { LESSONS } from '../data/lessons';
import { THEMES } from '../data/themes';
import { useData } from '../lib/store';
import { playFlip } from '../lib/sound';
import ReviseNav from '../components/ReviseNav';
import type { ThemeId } from '../types';

interface CardItem {
  key: string;
  theme: ThemeId;
  themeFr: string;
  en: string;
  fr: string;
}

export default function Flashcards() {
  const { progress, toggleFlashcard } = useData();
  const [filter, setFilter] = useState<ThemeId | 'all'>('all');
  const [direction, setDirection] = useState<'en-fr' | 'fr-en'>('en-fr');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const allCards = useMemo<CardItem[]>(() => {
    const out: CardItem[] = [];
    for (const l of LESSONS) {
      const t = THEMES.find((x) => x.id === l.theme);
      for (const [en, fr] of l.glossary) {
        out.push({
          key: `${l.theme}:${en}`,
          theme: l.theme,
          themeFr: t?.fr ?? l.theme,
          en,
          fr
        });
      }
    }
    return out;
  }, []);

  const cards = useMemo(
    () => (filter === 'all' ? allCards : allCards.filter((c) => c.theme === filter)),
    [allCards, filter]
  );

  const mastered = new Set(progress.flashcardsMastered ?? []);
  const current = cards[idx % Math.max(1, cards.length)];
  const masteredCount = allCards.filter((c) => mastered.has(c.key)).length;

  const next = () => {
    setFlipped(false);
    setIdx((i) => (i + 1) % cards.length);
  };
  const prev = () => {
    setFlipped(false);
    setIdx((i) => (i - 1 + cards.length) % cards.length);
  };
  const onFlip = () => {
    playFlip();
    setFlipped((f) => !f);
  };
  const onMaster = () => {
    if (!current) return;
    void toggleFlashcard(current.key);
    next();
  };

  return (
    <div className="page narrow">
      <ReviseNav />
      <header className="page-head row">
        <div>
          <h1>Flashcards</h1>
          <p className="lead">
            {masteredCount}/{allCards.length} termes connus. Touchez la carte pour la retourner.
          </p>
        </div>
        <div className="segmented">
          <button
            type="button"
            className={direction === 'en-fr' ? 'on' : ''}
            onClick={() => {
              setDirection('en-fr');
              setFlipped(false);
            }}
          >
            EN → FR
          </button>
          <button
            type="button"
            className={direction === 'fr-en' ? 'on' : ''}
            onClick={() => {
              setDirection('fr-en');
              setFlipped(false);
            }}
          >
            FR → EN
          </button>
        </div>
      </header>

      <div className="chips">
        <button
          className={`chip-toggle ${filter === 'all' ? 'on' : ''}`}
          onClick={() => {
            setFilter('all');
            setIdx(0);
            setFlipped(false);
          }}
        >
          Tous ({allCards.length})
        </button>
        {THEMES.map((t) => (
          <button
            key={t.id}
            className={`chip-toggle ${filter === t.id ? 'on' : ''}`}
            onClick={() => {
              setFilter(t.id);
              setIdx(0);
              setFlipped(false);
            }}
          >
            {t.short}
          </button>
        ))}
      </div>

      {current && (
        <>
          <div className="flash-stage">
            <button
              type="button"
              className={`flashcard ${flipped ? 'flipped' : ''}`}
              onClick={onFlip}
              aria-label="Retourner la carte"
            >
              <div className="flash-face front">
                <span className="eyebrow">
                  {current.themeFr} · {direction === 'en-fr' ? 'Anglais' : 'Français'}
                </span>
                <div className="flash-term" lang={direction === 'en-fr' ? 'en' : 'fr'}>
                  {direction === 'en-fr' ? current.en : current.fr}
                </div>
                <span className="muted small">Touchez pour retourner</span>
              </div>
              <div className="flash-face back">
                <span className="eyebrow">{direction === 'en-fr' ? 'Traduction française' : 'Terme anglais'}</span>
                <div className="flash-term" lang={direction === 'en-fr' ? 'fr' : 'en'}>
                  {direction === 'en-fr' ? current.fr : current.en}
                </div>
                <span className="muted small" lang={direction === 'en-fr' ? 'en' : 'fr'}>
                  {direction === 'en-fr' ? current.en : current.fr}
                </span>
              </div>
            </button>
          </div>

          <div className="actions center-row">
            <button className="btn plain" onClick={prev}>
              Précédente
            </button>
            <button className={`btn ${mastered.has(current.key) ? 'tinted' : 'primary'}`} onClick={onMaster}>
              {mastered.has(current.key) ? 'Je ne la connais plus' : 'Je connais'}
            </button>
            <button className="btn plain" onClick={next}>
              Suivante
            </button>
          </div>

          <p className="center muted small num">
            Carte {(idx % cards.length) + 1} / {cards.length}
          </p>
        </>
      )}
    </div>
  );
}
