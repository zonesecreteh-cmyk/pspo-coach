import { useState, type FormEvent } from 'react';
import { useData } from '../lib/store';

export default function Login() {
  const { signInGoogle, signInEmail, signUpEmail, continueLocal } = useData();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setBusy(true);
    try {
      if (mode === 'signin') {
        await signInEmail(email.trim(), password);
      } else {
        const msg = await signUpEmail(email.trim(), password);
        if (msg) setInfo(msg);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de connexion');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login">
      <div className="card">
        <img src="/icon.svg" alt="" width={56} height={56} />
        <h1>PSPO Coach</h1>
        <p className="lead">Préparez le PSPO I. Votre progression vous suit sur vos deux ordinateurs.</p>

        <div className="segmented full">
          <button type="button" className={mode === 'signin' ? 'on' : ''} onClick={() => setMode('signin')}>
            Connexion
          </button>
          <button type="button" className={mode === 'signup' ? 'on' : ''} onClick={() => setMode('signup')}>
            Créer un compte
          </button>
        </div>

        <form className="login-form" onSubmit={(e) => void onSubmit(e)}>
          <label className="field">
            Adresse e-mail
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@exemple.com" />
          </label>
          <label className="field">
            Mot de passe
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="6 caractères minimum"
            />
          </label>
          <button className="btn primary lg block" type="submit" disabled={busy}>
            {busy ? 'Connexion…' : mode === 'signin' ? 'Se connecter' : 'Créer mon compte'}
          </button>
        </form>

        <button
          type="button"
          className="btn tinted lg block"
          onClick={() => signInGoogle().catch((e: Error) => setError(e.message))}
        >
          Continuer avec Google
        </button>

        {error && <p className="error">{error}</p>}
        {info && <p className="pos small">{info}</p>}

        <button className="btn plain" onClick={continueLocal}>
          Continuer sans compte (sur cet ordinateur seulement)
        </button>
      </div>
    </div>
  );
}
