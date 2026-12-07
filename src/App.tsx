import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { PageLayout } from './components/layout/PageLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { CasesPage } from './pages/CasesPage';
import { CaseDetailPage } from './pages/CaseDetailPage';
import { TeamPage } from './pages/TeamPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { FeedbackFormPage } from './pages/FeedbackFormPage';
import { QuizPage } from './pages/QuizPage';
import { ShopPage } from './pages/ShopPage';
import { BookingPage } from './pages/BookingPage';

export const AppRoutes: React.FC = () => {
  return (
    <LanguageProvider>
      <PageLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:specialtySlug" element={<ServicesPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/cases/category/:categorySlug" element={<CasesPage />} />
          <Route path="/cases/:slug" element={<CaseDetailPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/doctors" element={<TeamPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          {/* Unlisted noindex patient feedback funnel */}
          <Route path="/feedback" element={<FeedbackFormPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/booking" element={<BookingPage />} />

          {/* Legacy Google-indexed URL compatibility redirects */}
          <Route path="/zh" element={<Navigate to="/" replace />} />
          <Route path="/zh/home" element={<Navigate to="/" replace />} />
          <Route path="/zh/homepage-inspiro" element={<Navigate to="/" replace />} />
          <Route path="/zh/our-team" element={<Navigate to="/team" replace />} />
          <Route path="/zh/services" element={<Navigate to="/services" replace />} />
          <Route path="/zh/services/*" element={<Navigate to="/services" replace />} />
          <Route path="/zh/about" element={<Navigate to="/about" replace />} />
          <Route path="/zh/contact" element={<Navigate to="/booking" replace />} />
          <Route path="/zh/booking" element={<Navigate to="/booking" replace />} />
          <Route path="/zh/shop" element={<Navigate to="/shop" replace />} />
          <Route path="/zh/articles" element={<Navigate to="/cases" replace />} />
          <Route path="/zh/cases" element={<Navigate to="/cases" replace />} />
          <Route path="/zh/*" element={<Navigate to="/" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageLayout>
    </LanguageProvider>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
