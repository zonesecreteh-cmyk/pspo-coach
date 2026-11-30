import type { ReactNode } from 'react';

/** Anneau de progression (inspiré des anneaux d'activité Apple). */
export default function Ring({
  pct,
  size = 120,
  stroke = 10,
  tone = 'accent',
  children
}: {
  pct: number;
  size?: number;
  stroke?: number;
  tone?: 'accent' | 'good' | 'gold';
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct || 0));
  return (
    <div className={`ring tone-${tone}`} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} />
        <circle
          className="ring-fill"
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={c - (clamped / 100) * c}
        />
      </svg>
      <div className="ring-content">{children}</div>
    </div>
  );
}
