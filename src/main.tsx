import React from 'react';
import { createRoot } from 'react-dom/client';
import { FileRouter } from '@instinct/files';
import { App } from './App';
import './style.css';

createRoot(document.getElementById('root')!).render(<FileRouter><App /></FileRouter>);

/* Offline shell: after the first visit the app opens without a network.
   Navigation stays network-first, so a new deploy is picked up immediately. */
if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
        const base = import.meta.env.BASE_URL || '/';
        navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => undefined);
    });
}
