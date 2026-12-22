import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop';
import JobListProvider from './components/requests/JobListProvider';
import NotFoundView from './views/errors/NotFoundView';
import HomeView from './views/home/HomeView';
import PrivacyView from './views/legal/PrivacyView';
import ContactView from './views/requests/ContactView';
import ServicesView from './views/services/ServicesView';

export default function App() {
  return (
    <JobListProvider>
      <Layout>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/services" element={<ServicesView />} />
          <Route path="/contact" element={<ContactView />} />
          <Route path="/privacy" element={<PrivacyView />} />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
      </Layout>
    </JobListProvider>
  );
}
