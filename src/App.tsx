import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { LoadingState } from './components/StateFeedback';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { CategoryHubPage } from './pages/CategoryHubPage';
import { LessonDetailPage } from './pages/LessonDetailPage';
import { VocabularyPage } from './pages/VocabularyPage';
import { PracticePage } from './pages/PracticePage';
import { DailyPage } from './pages/DailyPage';
import { ProgressPage } from './pages/ProgressPage';
import { AuthPage } from './pages/AuthPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { SearchPage } from './pages/SearchPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  return (
    <Layout>
      <ScrollToTop />
      <Suspense
        fallback={
          <div className="container-page py-10">
            <LoadingState message="Loading page..." />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/vocabulary" element={<VocabularyPage />} />
          <Route path="/grammar" element={<CategoryHubPage category="grammar" />} />
          <Route path="/speaking" element={<CategoryHubPage category="speaking" />} />
          <Route path="/reading" element={<CategoryHubPage category="reading" />} />
          <Route path="/writing" element={<CategoryHubPage category="writing" />} />
          <Route path="/listening" element={<CategoryHubPage category="listening" />} />
          <Route path="/lessons/:slug" element={<LessonDetailPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/daily" element={<DailyPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
