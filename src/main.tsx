import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter-tight';
import './styles/helvetica-now.css';
import './styles/global.css';
import './styles/home.css';
import './styles/lab.css';
import './styles/swatches.css';
import './styles/tailwind.css';
import App from './App';

// The `hn` class tightens display tracking for Helvetica Now Display.
document.documentElement.classList.add('hn');

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Built pages arrive prerendered (scripts/prerender.mjs), so hydrate them; the dev server sends an empty root.
if (root.firstElementChild)ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
