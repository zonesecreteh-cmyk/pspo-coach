import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { registerSW } from 'virtual:pwa-register';
import { DataProvider } from './lib/store';
import App from './App';
import './styles.css';

/**
 * Mises à jour de l'application installée.
 * Le service worker sert d'abord la version en cache (démarrage instantané, hors-ligne),
 * puis télécharge la nouvelle version ; en mode « autoUpdate », la page se recharge dès qu'elle est prête.
 * On vérifie au lancement, à chaque retour au premier plan et toutes les 30 minutes.
 */
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return;
    const check = () => {
      if (navigator.onLine) void registration.update();
    };
    window.setInterval(check, 30 * 60_000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check();
    });
    window.addEventListener('focus', check);
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <DataProvider>
        <App />
      </DataProvider>
    </HashRouter>
  </StrictMode>
);
