import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './App.scss';
import { loadConfig } from './configStore';
import { loadSounds } from './sounds';

if (import.meta.env.PROD) {
  document.addEventListener('contextmenu', (event) => event.preventDefault());
}

async function start() {
  const [config, sounds] = await Promise.all([loadConfig(), loadSounds()]);
  createRoot(document.getElementById('app')!).render(
    <StrictMode>
      <App config={config} sounds={sounds} />
    </StrictMode>,
  );
}

start().catch((error: unknown) => {
  console.error('Failed to start:', error);
  document.body.textContent = `起動に失敗しました: ${String(error)}`;
});
