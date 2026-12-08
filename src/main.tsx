import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// PWA Service Worker Registration
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .then((reg) => {
        // Check for a fresh worker so phones do not remain stuck on an old app shell.
        reg.update().catch(() => {});
        console.log('[SW Registered]', reg.scope);
      })
      .catch((err) => {
        console.warn('[SW Registration Notice]', err?.message || err);
      });
  });
}

