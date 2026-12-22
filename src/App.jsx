import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop';
import Page from './components/pages/Page';
import JobListProvider from './components/requests/JobListProvider';
import { pages } from './services/pages/PageService';

export default function App() {
  return (
    <JobListProvider>
      <Layout>
        <ScrollToTop />
        <Suspense>
          <Routes>
            {pages.map((page) => (
              <Route key={page.path} path={page.path} element={<Page page={page} />} />
            ))}
          </Routes>
        </Suspense>
      </Layout>
    </JobListProvider>
  );
}
