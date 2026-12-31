import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SITE_SWITCHES } from './data/clinicData';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { DentalEmergencyPage } from './pages/DentalEmergencyPage';
import { VideoConsultPage } from './pages/VideoConsultPage';
import { PatientGuidePage } from './pages/PatientGuidePage';
import { HealthTipsPage } from './pages/HealthTipsPage';
import { LocationPage } from './pages/LocationPage';
import { ContactPage } from './pages/ContactPage';
import { BookPage } from './pages/BookPage';
import { PrivacyDisclaimerPage } from './pages/PrivacyDisclaimerPage';
import { OwnerLoginPage } from './pages/OwnerLoginPage';
import { OwnerDashboardPage } from './pages/OwnerDashboardPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/treatments" element={<TreatmentsPage />} />
          <Route path="/treatments/:slug" element={<TreatmentDetailPage />} />
          <Route path="/dental-emergency" element={<DentalEmergencyPage />} />
          {SITE_SWITCHES.showVideoConsult && (
            <Route path="/video-consultation" element={<VideoConsultPage />} />
          )}
          <Route path="/patient-guide" element={<PatientGuidePage />} />
          <Route path="/health-tips" element={<HealthTipsPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/privacy-disclaimer" element={<PrivacyDisclaimerPage />} />
          <Route path="/owner-login" element={<OwnerLoginPage />} />
          <Route path="/owner-dashboard" element={<OwnerDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
