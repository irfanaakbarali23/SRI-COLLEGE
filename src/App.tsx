import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { INSTITUTION_INFO } from './data/institutionData';
import { ToastProvider } from './components/ToastContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ManagementPage } from './pages/ManagementPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { PharmacyDepartmentsPage } from './pages/PharmacyDepartmentsPage';
import { PolytechnicDepartmentsPage } from './pages/PolytechnicDepartmentsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { GalleryPage } from './pages/GalleryPage';
import { EventsPage } from './pages/EventsPage';
import { ContactPage } from './pages/ContactPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = INSTITUTION_INFO.tabTitle;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <ScrollManager />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/management" element={<ManagementPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route
              path="/departments/pharmacy"
              element={<PharmacyDepartmentsPage />}
            />
            <Route
              path="/departments/polytechnic"
              element={<PolytechnicDepartmentsPage />}
            />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ToastProvider>
  );
}
