import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { AppLayout } from './layouts/AppLayout';
import { AnalyzerPage } from './pages/AnalyzerPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { EmotionDetectorPage } from './pages/EmotionDetectorPage';
import { HistoryPage } from './pages/HistoryPage';
import { LandingPage } from './pages/LandingPage';
import { LearningCentrePage } from './pages/LearningCentrePage';
import { PaymentContextPage } from './pages/PaymentContextPage';
import { ProfilePage } from './pages/ProfilePage';
import { ScamExplainerPage } from './pages/ScamExplainerPage';
import { ScreenshotScannerPage } from './pages/ScreenshotScannerPage';
import { TrustedCirclePage } from './pages/TrustedCirclePage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route
            path="/dashboard"
            element={
              <AppLayout>
                <DashboardPage />
              </AppLayout>
            }
          />
          <Route
            path="/analyzer"
            element={
              <AppLayout>
                <AnalyzerPage />
              </AppLayout>
            }
          />
          <Route
            path="/scanner"
            element={
              <AppLayout>
                <ScreenshotScannerPage />
              </AppLayout>
            }
          />
          <Route
            path="/context"
            element={
              <AppLayout>
                <PaymentContextPage />
              </AppLayout>
            }
          />
          <Route
            path="/emotions"
            element={
              <AppLayout>
                <EmotionDetectorPage />
              </AppLayout>
            }
          />
          <Route
            path="/explainer"
            element={
              <AppLayout>
                <ScamExplainerPage />
              </AppLayout>
            }
          />
          <Route
            path="/circle"
            element={
              <AppLayout>
                <TrustedCirclePage />
              </AppLayout>
            }
          />
          <Route
            path="/learning"
            element={
              <AppLayout>
                <LearningCentrePage />
              </AppLayout>
            }
          />
          <Route
            path="/history"
            element={
              <AppLayout>
                <HistoryPage />
              </AppLayout>
            }
          />
          <Route
            path="/profile"
            element={
              <AppLayout>
                <ProfilePage />
              </AppLayout>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
