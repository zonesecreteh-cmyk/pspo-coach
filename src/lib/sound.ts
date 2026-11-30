/**
 * Synthétiseur audio tactile minimaliste (Web Audio API, 0 dépendance, 100 % hors-ligne).
 * Produit des retours sonores doux et rapides inspirés des interactions iOS / Apple Arcade.
 */

let ctx: AudioContext | null = null;
let enabled = true;

export function setSoundEnabled(v: boolean) {
  enabled = v;
}

function getCtx(): AudioContext | null {
  if (!enabled || typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    void ctx.resume();
  }
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = 'sine', gainVal = 0.08, delay = 0) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

/** Petit clic tactile au choix d'une option */
export function playTap() {
  tone(520, 0.045, 'triangle', 0.04);
}

/** Bonne réponse : accord ascendant clair, pitch augmente avec le combo */
export function playCorrect(combo = 1) {
  const boost = Math.min(combo - 1, 6) * 45;
  tone(587 + boost, 0.14, 'sine', 0.08, 0);
  tone(880 + boost, 0.22, 'sine', 0.09, 0.07);
}

/** Mauvaise réponse : son mat et doux */
export function playWrong() {
  tone(240, 0.14, 'triangle', 0.07, 0);
  tone(190, 0.2, 'triangle', 0.06, 0.09);
}

/** Flip de flashcard */
export function playFlip() {
  tone(440, 0.06, 'sine', 0.045, 0);
  tone(620, 0.08, 'sine', 0.04, 0.04);
}

/** Victoire / examen réussi / niveau supérieur */
export function playVictory() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => tone(f, 0.26, 'sine', 0.08, i * 0.08));
}
