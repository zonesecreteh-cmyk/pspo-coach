import type { Lang } from '../types';

/** Affiche un texte bilingue selon la préférence de langue. */
export function Bi({
  en,
  fr,
  lang,
  showHint = false,
  as: Tag = 'span'
}: {
  en: string;
  fr: string;
  lang: Lang;
  showHint?: boolean;
  as?: 'span' | 'p' | 'h2' | 'div';
}) {
  if (lang === 'en') return <Tag lang="en">{en}</Tag>;
  if (lang === 'fr') return <Tag lang="fr">{fr}</Tag>;
  if (lang === 'en-hint' && !showHint) return <Tag lang="en">{en}</Tag>;
  return (
    <Tag>
      <span lang="en">{en}</span>
      <span className="tr" lang="fr">
        {fr}
      </span>
    </Tag>
  );
}

export const LANG_LABEL: Record<Lang, string> = {
  'en-hint': 'EN (FR au clic)',
  en: 'EN',
  both: 'EN + FR',
  fr: 'FR'
};

export const nextLang = (l: Lang): Lang =>
  l === 'en-hint' ? 'en' : l === 'en' ? 'both' : l === 'both' ? 'fr' : 'en-hint';
