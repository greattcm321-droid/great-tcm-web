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

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <PageLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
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
            <Route path="/zh" element={<Navigate to="/" replace />} />
            <Route path="/zh/*" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageLayout>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
