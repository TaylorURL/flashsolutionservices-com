// Renders one route to HTML for scripts/BuildPagesService.mjs, along with the head tags the route asked for.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { company, indexable } from './constants/companies/CompanyConstants';
import { pagePaths } from './constants/routes/RouteConstants';
import { HeadContext } from './context/seo/HeadContext';
import { findPage, loadPage, pages } from './services/pages/PageService';
import { headTags } from './utils/seo/HeadTagUtility';

export { company, indexable, pagePaths };

// Rendering here is one pass and waits for nothing.
await Promise.all(pages.map(loadPage));

export function renderPage(path) {
  const head = {};
  const html = renderToString(
    <StrictMode>
      <HeadContext value={head}>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </HeadContext>
    </StrictMode>
  );
  return { html, view: findPage(path).file, ...headTags(head.metadata, head.jsonLd) };
}
