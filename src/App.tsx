<<<<<<< HEAD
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
=======
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { LandingView } from './components/LandingView';
import { AnalyzeWorkspace, type WorkspaceTab } from './components/AnalyzeWorkspace';
import { ResultsDashboard } from './components/ResultsDashboard';
import { PermissionResultView } from './components/PermissionResultView';
import { ComparisonResultView } from './components/ComparisonResultView';
import type {
  AnalysisResult,
  CompareSamplePair,
  ComparisonResult,
  PermissionAnalysisResult,
  PermissionPreset,
  SampleDocument,
} from './types/gotcha';

type ViewMode = 'home' | 'workspace' | 'results' | 'permission_result' | 'compare_result';
>>>>>>> 7c4e0f0 (Initial commit)

export default function App() {
  const [view, setView] = useState<ViewMode>('home');
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('pdf');

  // Samples fetched from server
  const [samples, setSamples] = useState<SampleDocument[]>([]);
  const [comparePairs, setComparePairs] = useState<CompareSamplePair[]>([]);
  const [permissionPresets, setPermissionPresets] = useState<PermissionPreset[]>([]);

  // Request states
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Results held strictly in memory (avoiding persistent storage of user documents)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [permissionResult, setPermissionResult] = useState<PermissionAnalysisResult | null>(null);
  const [comparisonResult, setComparisonResult] = useState<ComparisonResult | null>(null);

  useEffect(() => {
    fetch('/api/samples')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setSamples(data.documents || []);
        setComparePairs(data.comparePairs || []);
        setPermissionPresets(data.permissionPresets || []);
      })
      .catch(() => {
        // Non-fatal: users can still upload or paste their own text
      });
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const openWorkspace = (tab: WorkspaceTab = 'pdf') => {
    setWorkspaceTab(tab);
    setError(null);
    setView('workspace');
    scrollTop();
  };

  const handleAnalyzePdf = async (file: File, title: string) => {
    setIsLoading(true);
    setError(null);
    setLoadingStage('Extracting text from PDF and verifying pages…');
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', title);

      const stageTimer = setTimeout(() => {
        setLoadingStage('Running cost, privacy, and clause evidence analysis…');
      }, 1200);

      const res = await fetch('/api/analyze/pdf', {
        method: 'POST',
        body: formData,
      });
      clearTimeout(stageTimer);

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not analyse the uploaded PDF.');
      }

      setAnalysisResult(data as AnalysisResult);
      setView('results');
      scrollTop();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process this PDF.');
    } finally {
      setIsLoading(false);
      setLoadingStage('');
    }
  };

  const handleAnalyzeText = async (text: string, title: string) => {
    setIsLoading(true);
    setError(null);
    setLoadingStage('Scanning financial and privacy terms…');
    try {
      const stageTimer = setTimeout(() => {
        setLoadingStage('Generating explanations and verifying original clauses…');
      }, 900);

      const res = await fetch('/api/analyze/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, title }),
      });
      clearTimeout(stageTimer);

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not analyse the supplied text.');
      }

      setAnalysisResult(data as AnalysisResult);
      setView('results');
      scrollTop();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete the analysis.');
    } finally {
      setIsLoading(false);
      setLoadingStage('');
    }
  };

  const handleAnalyzePermissions = async (
    text: string,
    decisionType: string,
    title: string
  ) => {
    setIsLoading(true);
    setError(null);
    setLoadingStage('Interpreting supplied wording and checking what to verify…');
    try {
      const res = await fetch('/api/analyze/permissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, decisionType, title }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not analyse this permission prompt.');
      }
      setPermissionResult(data as PermissionAnalysisResult);
      setView('permission_result');
      scrollTop();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete this check.');
    } finally {
      setIsLoading(false);
      setLoadingStage('');
    }
  };

  const handleCompare = async (payload: {
    titleA: string;
    textA: string;
    fileA: File | null;
    titleB: string;
    textB: string;
    fileB: File | null;
  }) => {
    setIsLoading(true);
    setError(null);
    setLoadingStage('Comparing both agreements across costs, renewals, and privacy…');
    try {
      const formData = new FormData();
      formData.append('titleA', payload.titleA);
      formData.append('titleB', payload.titleB);
      if (payload.fileA) formData.append('fileA', payload.fileA);
      else formData.append('textA', payload.textA);
      if (payload.fileB) formData.append('fileB', payload.fileB);
      else formData.append('textB', payload.textB);

      const res = await fetch('/api/compare', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not compare the supplied agreements.');
      }
      setComparisonResult(data as ComparisonResult);
      setView('compare_result');
      scrollTop();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to compare these offers.');
    } finally {
      setIsLoading(false);
      setLoadingStage('');
    }
  };

  const handleLoadSampleAndAnalyze = (sample: SampleDocument) => {
    setWorkspaceTab('text');
    setView('workspace');
    scrollTop();
    void handleAnalyzeText(sample.text, sample.title);
  };

  return (
<<<<<<< HEAD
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
=======
    <div className="min-h-screen bg-[#070B16] text-slate-100">
      <Navbar
        currentView={view}
        onGoHome={() => {
          setView('home');
          scrollTop();
        }}
        onJumpToSection={(sectionId) => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenWorkspace={() => openWorkspace('pdf')}
      />

      <main>
        {view === 'home' && (
          <LandingView
            onStartAnalyze={(tab) => openWorkspace(tab || 'pdf')}
            onExploreFeatures={() =>
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
>>>>>>> 7c4e0f0 (Initial commit)
            }
            onLoadSampleAndAnalyze={handleLoadSampleAndAnalyze}
            samples={samples}
          />
        )}

        {view === 'workspace' && (
          <AnalyzeWorkspace
            activeTab={workspaceTab}
            onTabChange={setWorkspaceTab}
            samples={samples}
            comparePairs={comparePairs}
            permissionPresets={permissionPresets}
            isLoading={isLoading}
            loadingStage={loadingStage}
            error={error}
            onClearError={() => setError(null)}
            onAnalyzePdf={handleAnalyzePdf}
            onAnalyzeText={handleAnalyzeText}
            onAnalyzePermissions={handleAnalyzePermissions}
            onCompare={handleCompare}
          />
        )}

        {view === 'results' && analysisResult && (
          <ResultsDashboard
            result={analysisResult}
            onNewAnalysis={() => openWorkspace('text')}
          />
        )}

        {view === 'permission_result' && permissionResult && (
          <PermissionResultView
            result={permissionResult}
            onBack={() => openWorkspace('permissions')}
          />
        )}

        {view === 'compare_result' && comparisonResult && (
          <ComparisonResultView
            result={comparisonResult}
            onBack={() => openWorkspace('compare')}
          />
<<<<<<< HEAD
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
=======
        )}
      </main>
    </div>
>>>>>>> 7c4e0f0 (Initial commit)
  );
}
