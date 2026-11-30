import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../lib/store';
import { formatDuration, modeLabel } from '../lib/quiz';
import { computeMilestones, computeReadiness, computeStudyPlan, getStreak, nextAction, todayLog, weekDays } from '../lib/game';
import { useStartSession } from '../lib/useStart';
import { themeName } from '../data/themes';
import Icon from '../components/Icon';
import Ring from '../components/Ring';

/**
 * Aujourd'hui — 3 blocs, dans l'ordre d'importance :
 * 1. Reprendre (uniquement si une partie est en cours, quel que soit l'ordinateur)
 * 2. Séance du jour (une seule action principale) + la semaine + la prochaine étape conseillée
 * 3. Prêt pour l'examen (Indice de préparation et Product Goal)
 */
export default function Home() {
  const { active, attempts, progress, user, deviceId } = useData();
  const nav = useNavigate();
  const start = useStartSession();

  const plan = computeStudyPlan(progress);
  const log = todayLog(progress);
  const done = log.n >= log.goal;
  const streak = getStreak(progress);
  const week = weekDays(progress);
  const readiness = computeReadiness(progress, attempts);
  const next = nextAction(progress, attempts);
  const nextMilestone = computeMilestones(progress, attempts).find((m) => !m.done);
  const firstName = user?.name.split(' ')[0];
  const answered = active ? Object.values(active.answers).filter((a) => a.length).length : 0;

  const runNext = () => {
    if (next.kind === 'theme') start({ mode: 'practice', theme: next.theme.id, count: 10 });
    else start({ mode: next.kind });
  };

  const hour = new Date().getHours();
  const greeting = hour < 5 || hour >= 18 ? 'Bonsoir' : 'Bonjour';

  return (
    <div className="page home">
      <header className="page-head">
        <p className="eyebrow">{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <h1>{firstName ? `${greeting} ${firstName}` : greeting}</h1>
      </header>

      {active && (
        <section className="card resume" aria-label="Partie en cours">
          <div className="resume-text">
            <p className="eyebrow">Partie en cours</p>
            <h2>
              {modeLabel[active.mode]}
              {active.theme ? ` · ${themeName(active.theme)}` : ''}
            </h2>
            <p className="muted">
              {answered}/{active.questionIds.length} réponses · {formatDuration(active.elapsedMs)} ·{' '}
              {active.device === deviceId ? 'sur cet ordinateur' : `commencée sur ${active.deviceName}`}
            </p>
          </div>
          <button className="btn primary lg" onClick={() => nav('/session')}>
            <Icon name="play" size={16} /> Reprendre
          </button>
        </section>
      )}

      <section className="card today" aria-label="Séance du jour">
        <div className="today-main">
          <Ring pct={(log.n / log.goal) * 100} size={132} stroke={12} tone={done ? 'good' : 'accent'}>
            <span className="ring-num">{Math.min(log.n, log.goal)}</span>
            <span className="ring-of">/ {log.goal}</span>
          </Ring>
          <div className="today-text">
            <p className="eyebrow">
              {plan.daysLeft !== null ? `Examen dans ${plan.daysLeft} jour${plan.daysLeft > 1 ? 's' : ''}` : 'Séance du jour'}
            </p>
            <h2>{done ? 'Séance du jour terminée' : `${log.goal - log.n} question${log.goal - log.n > 1 ? 's' : ''} pour aujourd'hui`}</h2>
            <p className="muted">
              {done
                ? 'Votre série est prolongée. Vous pouvez continuer ou vous arrêter là.'
                : `Révisions dues, nouvelles questions et points faibles, choisis pour vous. Environ ${Math.max(3, Math.round(((log.goal - log.n) * 45) / 60))} min.`}
            </p>
            {plan.todayIds.length > 0 && (
              <button
                className={`btn ${done ? 'tinted' : 'primary'} lg`}
                onClick={() => start({ mode: 'daily', ids: done ? plan.todayIds.slice(0, 10) : plan.todayIds.slice(0, log.goal - log.n) })}
              >
                {done ? 'Faire 10 questions de plus' : log.n > 0 ? 'Continuer la séance' : 'Commencer la séance'}
              </button>
            )}
          </div>
        </div>

        <div className="week" aria-label="Séances de la semaine">
          {week.map((d) => (
            <div
              key={d.key}
              className={`week-day ${d.done ? 'done' : ''} ${d.isToday ? 'today' : ''} ${d.isFuture ? 'future' : ''}`}
              title={`${d.key} : ${d.n} question(s)`}
            >
              <span className="week-dot">{d.done && <Icon name="check" size={14} />}</span>
              <span className="week-label">{d.label}</span>
            </div>
          ))}
          <div className="week-streak">
            <Icon name="flame" size={16} />
            <span>
              <strong>{streak.count}</strong> jour{streak.count > 1 ? 's' : ''} de suite
            </span>
            {streak.best > streak.count && <span className="muted small">record {streak.best}</span>}
          </div>
        </div>

        <button className="next-step" onClick={runNext}>
          <span className="next-label">Ensuite</span>
          <span className="next-body">
            <strong>{next.title}</strong>
            <span className="muted">{next.reason}</span>
          </span>
          <Icon name="chevronRight" size={18} />
        </button>
      </section>

      <Link to="/progress" className="card readiness-card" aria-label="Prêt pour l'examen">
        <div className="readiness-score">
          <span className="eyebrow">Indice de préparation</span>
          <span className="score-xl num">{readiness.score}</span>
          <span className="tier">{readiness.tier.name}</span>
        </div>
        <div className="readiness-body">
          <div className="goal-steps" aria-label={`${readiness.goalExams} examen(s) à 90 % sur 3`}>
            {[0, 1, 2].map((i) => (
              <span key={i} className={i < readiness.goalExams ? 'on' : ''} />
            ))}
          </div>
          <p>
            <strong>Product Goal : {readiness.goalExams}/3</strong> examens blancs à 90 % ou plus
          </p>
          <p className="muted small">
            {readiness.tier.hint}
            {nextMilestone ? ` Prochain jalon : ${nextMilestone.title} (${nextMilestone.current}/${nextMilestone.target}).` : ''}
          </p>
        </div>
        <Icon name="chevronRight" size={20} className="card-chevron" />
      </Link>
    </div>
  );
}
