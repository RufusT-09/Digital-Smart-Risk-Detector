import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AppProvider } from './contexts/AppContext';
import { AppLayout } from './layouts/AppLayout';
import { AnalyzerPage } from './pages/AnalyzerPage';
import { DashboardPage } from './pages/DashboardPage';
import { EmotionDetectorPage } from './pages/EmotionDetectorPage';
import { HistoryPage } from './pages/HistoryPage';
import { LandingPage } from './pages/LandingPage';
import { LearningCentrePage } from './pages/LearningCentrePage';
import { LoginPage } from './pages/LoginPage';
import { PaymentContextPage } from './pages/PaymentContextPage';
import { ProfilePage } from './pages/ProfilePage';
import { RegisterPage } from './pages/RegisterPage';
import { ScamExplainerPage } from './pages/ScamExplainerPage';
import { ScreenshotScannerPage } from './pages/ScreenshotScannerPage';
import { TrustedCirclePage } from './pages/TrustedCirclePage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/auth" element={<Navigate to="/login" replace />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <DashboardPage />
                </AppLayout>
              </ProtectedRoute>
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
              <ProtectedRoute>
                <AppLayout>
                  <TrustedCirclePage />
                </AppLayout>
              </ProtectedRoute>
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
              <ProtectedRoute>
                <AppLayout>
                  <HistoryPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <ProfilePage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
