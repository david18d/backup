import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import '@fontsource/outfit/latin-800.css';
import './styles.css';
import { App } from './App';
import { db, ensureSeed } from './db';
import { startAnsicht } from './logic/geschenk';
import { Geschenk } from './screens/GeschenkScreen';
import { refresh } from './logic/engine';

registerSW({ immediate: true });

async function start() {
  // Daten dauerhaft behalten (Safari löscht sonst ggf. nach längerer Nichtnutzung)
  try {
    await navigator.storage?.persist?.();
  } catch {
    /* nicht schlimm */
  }
  const ansicht = startAnsicht(!(await db.settings.get('main')));
  await ensureSeed();
  const celebrations = await refresh();
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Geschenk start={ansicht}>
        <App initialCelebrations={celebrations} />
      </Geschenk>
    </StrictMode>
  );
}

start();
