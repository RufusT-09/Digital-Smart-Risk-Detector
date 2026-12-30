import type {
  AnalysisResult,
  AuthUser,
  DashboardStats,
  DemoMessage,
  LangCode,
  LearningProgress,
  LearningScenario,
  PaymentContextPayload,
  ReviewRequestItem,
  ScanRecord,
  ScamPatternItem,
  TrustedContact,
} from '../types';

// Keep Bearer token strictly in memory (never localStorage/sessionStorage).
let authToken: string | null = null;

export function setAuthToken(token: string | null): void {
  authToken = token;
}

export function getAuthToken(): string | null {
  return authToken;
}

async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }
  const res = await fetch(path, { ...options, headers });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    throw new Error(
      typeof data.error === 'string'
        ? data.error
        : `Request failed with status ${res.status}`
    );
  }
  return data as T;
}

export const api = {
  register: (payload: {
    fullName: string;
    email: string;
    password: string;
    termsAccepted: boolean;
    preferredLanguage?: LangCode;
  }) =>
    apiRequest<{ token: string; user: AuthUser; expiresInHours?: number }>(
      '/api/auth/register',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    ),

  login: (payload: { email: string; password: string; rememberMe?: boolean }) =>
    apiRequest<{ token: string; user: AuthUser; expiresInHours?: number }>(
      '/api/auth/login',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    ),

  forgotPassword: (email: string) =>
    apiRequest<{
      accepted: boolean;
      emailDeliveryConfigured: boolean;
      message: string;
    }>('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  logout: () =>
    apiRequest<{ loggedOut: boolean }>('/api/auth/logout', {
      method: 'POST',
    }),

  enterDemo: () =>
    apiRequest<{ token: string; user: AuthUser; expiresInHours?: number }>(
      '/api/auth/demo',
      {
        method: 'POST',
      }
    ),

  me: () => apiRequest<{ user: AuthUser }>('/api/auth/me'),

  updateProfile: (payload: {
    fullName?: string;
    preferredLanguage?: LangCode;
    privacyAutoSave?: boolean;
    shareConsentDefault?: boolean;
  }) =>
    apiRequest<{ user: AuthUser }>('/api/auth/profile', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  getDashboardStats: (lang: LangCode) =>
    apiRequest<DashboardStats>(`/api/dashboard/stats?lang=${encodeURIComponent(lang)}`),

  getDemoMessages: () =>
    apiRequest<{ messages: DemoMessage[]; fictionalNotice: boolean }>(
      '/api/content/demo-messages'
    ),

  getScamPatterns: () =>
    apiRequest<{ patterns: ScamPatternItem[] }>('/api/content/scam-patterns'),

  getLearningScenarios: () =>
    apiRequest<{ scenarios: LearningScenario[] }>('/api/content/learning-scenarios'),

  analyzeMessage: (payload: {
    text: string;
    inputLanguage?: LangCode;
    explanationLanguage: LangCode;
    scanType?: 'message' | 'screenshot' | 'emotion';
    saveToHistory?: boolean;
    title?: string;
  }) =>
    apiRequest<{ result: AnalysisResult; savedId: string | null }>(
      '/api/analyze/message',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    ),

  analyzePaymentContext: (payload: PaymentContextPayload) =>
    apiRequest<{ result: AnalysisResult; savedId: string | null }>(
      '/api/analyze/payment-context',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    ),

  extractOcr: (payload: { imageBase64: string; mimeType: 'image/png' | 'image/jpeg' }) =>
    apiRequest<{ text: string; engine: string; message?: string }>('/api/analyze/ocr', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getHistory: () => apiRequest<{ items: ScanRecord[] }>('/api/history'),

  saveHistoryItem: (payload: {
    scanType: 'message' | 'screenshot' | 'payment_context' | 'emotion';
    title: string;
    inputText: string;
    result: AnalysisResult;
    contextJson?: string | null;
  }) =>
    apiRequest<{ item: ScanRecord }>('/api/history', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteHistoryItem: (id: string) =>
    apiRequest<{ deleted: boolean }>(`/api/history/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  clearHistory: () =>
    apiRequest<{ cleared: boolean }>('/api/history', {
      method: 'DELETE',
    }),

  getContacts: () =>
    apiRequest<{ contacts: TrustedContact[] }>('/api/trusted-circle/contacts'),

  addContact: (payload: {
    contactName: string;
    contactEmail: string;
    relationship: string;
  }) =>
    apiRequest<{ contact: TrustedContact }>('/api/trusted-circle/contacts', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteContact: (id: string) =>
    apiRequest<{ deleted: boolean }>(
      `/api/trusted-circle/contacts/${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    ),

  getReviews: () =>
    apiRequest<{ reviews: ReviewRequestItem[]; simulatedNotifications: boolean }>(
      '/api/trusted-circle/reviews'
    ),

  createReview: (payload: {
    contactId: string;
    scanId: string;
    consentGranted: boolean;
    note?: string;
  }) =>
    apiRequest<{ id: string; simulated: boolean; message: string }>(
      '/api/trusted-circle/reviews',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    ),

  respondReview: (
    id: string,
    payload: {
      response: 'looks_suspicious' | 'needs_verification' | 'unable_to_determine';
      responseNote?: string;
    }
  ) =>
    apiRequest<{ updated: boolean }>(
      `/api/trusted-circle/reviews/${encodeURIComponent(id)}/respond`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    ),

  getLearningProgress: () =>
    apiRequest<LearningProgress>('/api/learning/progress'),

  submitLearningAnswer: (payload: { scenarioId: string; selectedAnswer: number }) =>
    apiRequest<{
      scenarioId: string;
      isCorrect: boolean;
      correctIndex: number;
      score: number;
      explanation: Record<LangCode, string>;
      learningPoints: Record<LangCode, string[]>;
    }>('/api/learning/submit', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
