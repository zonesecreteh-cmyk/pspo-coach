// Vérifie la cohérence de la banque de questions (critère de la Definition of Done).
// Usage : npm run check:questions
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const entry = fileURLToPath(new URL('../src/data/questions.ts', import.meta.url));
const res = await build({
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'neutral'
});
const code = res.outputFiles[0].text;
const { QUESTIONS } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));

const errors = [];
const ids = new Set();
const perTheme = {};
for (const q of QUESTIONS) {
  if (ids.has(q.id)) errors.push(`${q.id}: identifiant en double`);
  ids.add(q.id);
  perTheme[q.theme] = (perTheme[q.theme] ?? 0) + 1;
  if (!q.en || !q.fr || !q.expFr || !q.expEn) errors.push(`${q.id}: texte manquant`);
  if (q.options.some((o) => !o.en || !o.fr)) errors.push(`${q.id}: option non traduite`);
  if (!q.correct.length || q.correct.some((c) => c < 0 || c >= q.options.length)) errors.push(`${q.id}: bonne réponse invalide`);
  if (q.type !== 'multi' && q.correct.length !== 1) errors.push(`${q.id}: une seule bonne réponse attendue`);
  if (q.type === 'multi' && q.correct.length < 2) errors.push(`${q.id}: choix multiple avec < 2 bonnes réponses`);
}
console.log(`${QUESTIONS.length} questions`, perTheme);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('OK : banque de questions valide');
