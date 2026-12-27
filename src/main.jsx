import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { findPage, loadPage, prefetchLinks, reloadOnce } from './services/pages/PageService';
import './styles/index.css';
import './styles/House.css';
import './styles/Parts.css';
import './styles/Pages.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// The page's own script comes first, so the first render matches the markup already on the screen.
// Not awaited at the top level: that script imports this file, and the two would wait for each other.
loadPage(findPage(window.location.pathname)).then(() => {
  // Built pages arrive with their markup in place; the dev server sends an empty root.
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
  prefetchLinks();
}, reloadOnce);
