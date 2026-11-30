import { Suspense, lazy, useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useData } from './lib/store';
import { getStreak, todayKey, todayLog } from './lib/game';
import Icon, { type IconName } from './components/Icon';
import Home from './pages/Home';
import Login from './pages/Login';

const ExamStart = lazy(() => import('./pages/ExamStart'));
const Practice = lazy(() => import('./pages/Practice'));
const SessionPage = lazy(() => import('./pages/SessionPage'));
const Results = lazy(() => import('./pages/Results'));
const Revise = lazy(() => import('./pages/Revise'));
const Lessons = lazy(() => import('./pages/Lessons'));
const LessonDetail = lazy(() => import('./pages/LessonDetail'));
const ScrumGuide = lazy(() => import('./pages/ScrumGuide'));
const Notebook = lazy(() => import('./pages/Notebook'));
const Flashcards = lazy(() => import('./pages/Flashcards'));
const ProgressPage = lazy(() => import('./pages/ProgressPage'));
const Settings = lazy(() => import('./pages/Settings'));

/** 5 sections, nommées d'après leur contenu (principe « Wayfinding » d'Apple). */
const NAV: { to: string; label: string; icon: IconName; match: string[] }[] = [
  { to: '/', label: "Aujourd'hui", icon: 'today', match: ['/'] },
  { to: '/practice', label: "S'entraîner", icon: 'target', match: ['/practice'] },
  { to: '/exam', label: 'Examens', icon: 'timer', match: ['/exam'] },
  { to: '/revise', label: 'Réviser', icon: 'book', match: ['/revise', '/lessons', '/guide', '/flashcards', '/notebook'] },
  { to: '/progress', label: 'Progression', icon: 'chart', match: ['/progress'] }
];

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function App() {
  const { status, cloud, progress, setReminder } = useData();
  const [installEv, setInstallEv] = useState<BeforeInstallPromptEvent | null>(null);
  const loc = useLocation();
  const inSession = loc.pathname === '/session';

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEv(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setInstallEv(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  /* Rappel quotidien : une notification si la séance du jour n'est pas terminée à l'heure choisie. */
  useEffect(() => {
    const r = progress.reminder;
    if (!r?.enabled || !('Notification' in window) || Notification.permission !== 'granted') return;
    const check = () => {
      const today = todayKey();
      if (r.lastNotifiedDate === today) return;
      const log = todayLog(progress);
      if (log.n >= log.goal) return;
      const now = new Date();
      const [hh, mm] = r.time.split(':').map(Number);
      if (now.getHours() > hh || (now.getHours() === hh && now.getMinutes() >= mm)) {
        new Notification('PSPO Coach', { body: `Séance du jour : ${log.n}/${log.goal} questions. Quelques minutes suffisent.` });
        void setReminder({ ...r, lastNotifiedDate: today });
      }
    };
    check();
    const iv = window.setInterval(check, 60_000);
    return () => window.clearInterval(iv);
  }, [progress, setReminder]);

  if (status === 'loading') return <div className="splash">PSPO Coach</div>;
  if (status === 'signedOut') return <Login />;

  const streak = getStreak(progress);
  const isActive = (match: string[]) =>
    match.some((m) => (m === '/' ? loc.pathname === '/' : loc.pathname.startsWith(m)));

  const install = async () => {
    if (!installEv) return;
    await installEv.prompt();
    if ((await installEv.userChoice).outcome === 'accepted') setInstallEv(null);
  };

  return (
    <div className="shell">
      {!inSession && (
        <header className="topbar">
          <Link to="/" className="brand">
            <img src="/icon.svg" alt="" width={24} height={24} />
            <span>PSPO Coach</span>
          </Link>
          <nav className="nav" aria-label="Navigation principale">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={() => (isActive(n.match) ? 'active' : '')}>
                <Icon name={n.icon} size={18} />
                <span>{n.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="topbar-end">
            {installEv && (
              <button className="btn tinted sm" onClick={() => void install()}>
                <Icon name="download" size={16} /> Installer
              </button>
            )}
            <span
              className={`chip streak ${streak.todayDone ? 'done' : ''}`}
              title={streak.todayDone ? 'Séance du jour terminée' : 'Terminez la séance du jour pour prolonger la série'}
            >
              <Icon name="flame" size={14} /> {streak.count} j
            </span>
            <span className={`sync-dot ${cloud ? 'on' : ''}`} title={cloud ? 'Synchronisé entre vos ordinateurs' : 'Données sur cet ordinateur uniquement'} />
            <NavLink to="/settings" className="icon-btn" aria-label="Réglages" title="Réglages">
              <Icon name="gear" size={19} />
            </NavLink>
          </div>
        </header>
      )}

      <main className={inSession ? 'main session-main' : 'main'}>
        <Suspense fallback={<div className="page center muted">Chargement…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/exam" element={<ExamStart />} />
            <Route path="/session" element={<SessionPage />} />
            <Route path="/results/:id" element={<Results />} />
            <Route path="/revise" element={<Revise />} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/lessons/:theme" element={<LessonDetail />} />
            <Route path="/guide" element={<ScrumGuide />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/notebook" element={<Notebook />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      {!inSession && (
        <nav className="tabbar" aria-label="Navigation principale (mobile)">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={() => (isActive(n.match) ? 'active' : '')}>
              <Icon name={n.icon} size={22} />
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}
