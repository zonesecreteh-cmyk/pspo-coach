import { useRef, useState } from 'react';
import { useData, type ExportPayload } from '../lib/store';
import { supabaseEnabled } from '../supabase';
import type { Lang, ThemePref } from '../types';

const LANGS: [Lang, string][] = [
  ['en-hint', 'Anglais d’abord + traduction FR au clic / touche T (idéal examen)'],
  ['both', 'Anglais + traduction française affichée en permanence'],
  ['en', 'Anglais uniquement (conditions réelles)'],
  ['fr', 'Français uniquement']
];

const THEMES_PREF: [ThemePref, string][] = [
  ['system', 'Système'],
  ['light', 'Clair'],
  ['dark', 'Sombre']
];

export default function Settings() {
  const {
    progress,
    setLang,
    setThemePref,
    setSound,
    setExamDate,
    setReminder,
    deviceName,
    setDeviceName,
    cloud,
    user,
    signInGoogle,
    signOut,
    exportData,
    importData
  } = useData();

  const fileRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [notifMsg, setNotifMsg] = useState<string | null>(null);
  const themePref = progress.themePref ?? 'system';
  const soundOn = progress.sound ?? true;
  const reminder = progress.reminder ?? { enabled: false, time: '18:30' };

  const toggleReminder = async (enabled: boolean) => {
    setNotifMsg(null);
    if (enabled && 'Notification' in window) {
      if (Notification.permission === 'default') {
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') {
          setNotifMsg('Autorisation de notification refusée par le navigateur.');
          return;
        }
      } else if (Notification.permission === 'denied') {
        setNotifMsg('Les notifications sont bloquées dans les paramètres du navigateur.');
        return;
      }
    }
    await setReminder({ ...reminder, enabled });
  };

  const testNotification = () => {
    if (!('Notification' in window)) {
      setNotifMsg('Notifications non supportées par ce navigateur.');
      return;
    }
    if (Notification.permission !== 'granted') {
      void Notification.requestPermission().then((p) => {
        if (p === 'granted') {
          new Notification('PSPO Coach', { body: 'Votre séance du jour vous attend.' });
        } else {
          setNotifMsg('Autorisez les notifications pour tester.');
        }
      });
      return;
    }
    new Notification('PSPO Coach', { body: 'Votre séance du jour vous attend.' });
  };

  const onExport = () => {
    const data = exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pspo-coach-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const onImportFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as ExportPayload;
      await importData(parsed);
      setImportMsg('Sauvegarde importée.');
    } catch {
      setImportMsg('Fichier JSON invalide.');
    }
  };

  return (
    <div className="page narrow">
      <header className="page-head">
        <h1>Réglages</h1>
      </header>

      <section className="card">
        <h2>Apparence et son</h2>
        <div className="segmented" role="group" aria-label="Thème visuel">
          {THEMES_PREF.map(([val, label]) => (
            <button key={val} className={themePref === val ? 'on' : ''} onClick={() => setThemePref(val)}>
              {label}
            </button>
          ))}
        </div>
        <label className="toggle-row inline">
          <span>
            <strong>Sons</strong>
            <span className="muted small">Bonne réponse, erreur, examen réussi.</span>
          </span>
          <input type="checkbox" className="switch" checked={soundOn} onChange={(e) => setSound(e.target.checked)} />
        </label>
      </section>

      <section className="card">
        <h2>Date d'examen</h2>
        <label className="field">
          Date cible du PSPO I
          <input
            type="date"
            value={progress.examDate ?? ''}
            onChange={(e) => void setExamDate(e.target.value)}
          />
        </label>
        <p className="muted small">Sert à calculer la taille de la séance du jour et le compte à rebours.</p>
      </section>

      <section className="card">
        <h2>Rappel quotidien</h2>
        <label className="toggle-row inline">
          <span>
            <strong>Me rappeler la séance du jour</strong>
            <span className="muted small">Une notification, seulement si la séance n'est pas terminée.</span>
          </span>
          <input type="checkbox" className="switch" checked={reminder.enabled} onChange={(e) => void toggleReminder(e.target.checked)} />
        </label>
        <div className="field-row">
          <label className="field narrow-field">
            Heure du rappel
            <input
              type="time"
              value={reminder.time}
              onChange={(e) => void setReminder({ ...reminder, time: e.target.value })}
            />
          </label>
          <button type="button" className="btn ghost sm" onClick={testNotification}>
            Tester la notification
          </button>
        </div>
        {notifMsg && <p className="error">{notifMsg}</p>}
      </section>

      <section className="card">
        <h2>Langue des questions</h2>
        {LANGS.map(([v, label]) => (
          <label key={v} className="check">
            <input type="radio" name="lang" checked={progress.lang === v} onChange={() => setLang(v)} />
            {label}
          </label>
        ))}
        <p className="muted small">Modifiable aussi pendant une séance.</p>
      </section>

      <section className="card">
        <h2>Cet ordinateur</h2>
        <label className="field">
          Nom de l'appareil
          <input value={deviceName} onChange={(e) => setDeviceName(e.target.value)} maxLength={40} />
        </label>
        <p className="muted small">Affiché quand vous reprenez une partie commencée sur l'autre ordinateur (ex. « PC Bureau », « Portable »).</p>
      </section>

      <section className="card">
        <h2>Sauvegarde</h2>
        <p className="muted small">Un fichier de secours avec votre historique, vos notes et votre progression.</p>
        <div className="actions">
          <button className="btn ghost" onClick={onExport}>
            Exporter (.json)
          </button>
          <button className="btn ghost" onClick={() => fileRef.current?.click()}>
            Importer (.json)
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={(e) => void onImportFile(e.target.files?.[0])}
          />
        </div>
        {importMsg && <p className="small pos">{importMsg}</p>}
      </section>

      <section className="card">
        <h2>Synchronisation</h2>
        {cloud && user ? (
          <>
            <p>
              Connecté avec <strong>{user.email}</strong>. Votre progression et vos parties en cours sont synchronisées sur vos ordinateurs.
            </p>
            <button className="btn ghost" onClick={() => void signOut()}>
              Se déconnecter
            </button>
          </>
        ) : supabaseEnabled ? (
          <>
            <p>
              Mode local actif : vos données restent sur cet ordinateur. Votre progression locale sera importée automatiquement à votre première connexion.
            </p>
            <div className="actions">
              <button className="btn primary" onClick={() => void signOut()}>
                Se connecter (e-mail ou Google)
              </button>
              <button className="btn ghost" onClick={() => void signInGoogle()}>
                Connexion directe Google
              </button>
            </div>
          </>
        ) : (
          <p className="muted">
            Supabase n'est pas encore configuré : l'application fonctionne en mode local. Créez <code>.env.local</code> avec <code>VITE_SUPABASE_URL</code> et <code>VITE_SUPABASE_ANON_KEY</code> et exécutez <code>supabase/schema.sql</code> (voir <code>docs/guide-installation.md</code>).
          </p>
        )}
      </section>

      <p className="muted small center footnote">
        PSPO Coach · version {__APP_VERSION__} du{' '}
        {new Date(__BUILD_DATE__).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}
      </p>
    </div>
  );
}
