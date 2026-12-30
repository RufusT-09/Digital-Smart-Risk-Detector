export type LangCode = 'en' | 'ta' | 'hi';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export type EmotionCategory =
  | 'Fear'
  | 'Urgency'
  | 'Reward'
  | 'Authority'
  | 'Trust'
  | 'Threat';

export interface AuthUser {
  id: string;
  full_name: string;
  email: string;
  preferred_language: LangCode;
  privacy_auto_save: boolean;
  share_consent_default: boolean;
  is_demo: boolean;
  created_at: string;
}

export interface EmotionalTacticResult {
  category: EmotionCategory;
  detected: boolean;
  snippet: string;
  explanation: string;
  whySuspicious: string;
}

export interface AnalysisIndicator {
  id: string;
  label: string;
  weight: number;
  snippet: string;
  group: string;
}

export type RiskFactorKey =
  | 'urgency_pressure'
  | 'unknown_sender'
  | 'credential_request'
  | 'suspicious_payment'
  | 'fake_claims'
  | 'emotional_manipulation';

export type FactorStatus = 'detected' | 'not_detected' | 'uncertain';

export interface RiskFactorBreakdown {
  key: RiskFactorKey;
  label: string;
  status: FactorStatus;
  raw_points: number;
  contribution_points: number;
  max_points: number;
  share_percent: number;
  reason: string;
  evidence: string[];
}

export interface RiskScoreAdjustment {
  id: string;
  label: string;
  points: number;
}

export interface RiskScoreExplanation {
  overall_score: number;
  risk_level: RiskLevel;
  rationale: string;
  score_adjustments: RiskScoreAdjustment[];
  factors: RiskFactorBreakdown[];
  detected_warnings: string[];
  uncertain_items: string[];
}

export type HighlightCategory = 'high_risk' | 'urgency' | 'sensitive_info';

export interface HighlightedPhrase {
  id: string;
  text: string;
  start: number;
  end: number;
  category: HighlightCategory;
  label: string;
  explanation: string;
  context_note?: string;
}

export interface AnalysisResult {
  risk_score: number;
  risk_level: RiskLevel;
  confidence: 'Low' | 'Medium' | 'High';
  engine_mode: 'gemini_ai' | 'rule_fallback';
  fallback_reason?: string;
  summary: string;
  detected_indicators: string[];
  indicator_details?: AnalysisIndicator[];
  emotional_tactics: EmotionalTacticResult[];
  scam_techniques?: string[];
  suspicious_statements?: string[];
  warning_signs: string[];
  recommendation: string;
  uncertainty_note?: string;
  risk_breakdown?: RiskScoreExplanation;
  analyzed_text?: string;
  highlighted_phrases?: HighlightedPhrase[];
  input_language?: LangCode;
  explanation_language?: LangCode;
}

export interface ScanRecord {
  id: string;
  scan_type: 'message' | 'screenshot' | 'payment_context' | 'emotion';
  title: string;
  input_text: string;
  input_language: LangCode;
  explanation_language: LangCode;
  risk_score: number;
  risk_level: RiskLevel;
  confidence: string;
  engine_mode: string;
  summary: string;
  detected_indicators: string[];
  emotional_tactics: EmotionalTacticResult[];
  warning_signs: string[];
  recommendation: string;
  context: Record<string, unknown> | null;
  risk_breakdown?: RiskScoreExplanation;
  highlighted_phrases?: HighlightedPhrase[];
  created_at: string;
}

export interface DashboardStats {
  authenticated: boolean;
  isDemo: boolean;
  totals: { total: number; high: number; medium: number; low: number };
  recentScans: ScanRecord[];
  topPatterns: Array<{ name: string; count: number }>;
  dailyTip: string;
}

export interface DemoMessage {
  id: string;
  label: string;
  category: 'scam' | 'legitimate';
  language: LangCode;
  scamType: string;
  text: string;
}

export interface ScamPatternItem {
  id: string;
  title: Record<LangCode, string>;
  description: Record<LangCode, string>;
  howItWorks: Record<LangCode, string>;
  warningSigns: Record<LangCode, string[]>;
  example: string;
  preventionTips: Record<LangCode, string[]>;
}

export interface LearningScenario {
  id: string;
  points: number;
  title: Record<LangCode, string>;
  situation: Record<LangCode, string>;
  question: Record<LangCode, string>;
  options: Record<LangCode, string[]>;
  correctIndex: number;
  explanation: Record<LangCode, string>;
  learningPoints: Record<LangCode, string[]>;
}

export interface LearningProgress {
  completed: Array<{
    scenarioId: string;
    selectedAnswer: number;
    isCorrect: boolean;
    score: number;
    completedAt: string;
  }>;
  totalScenarios: number;
  completedCount: number;
  correctCount: number;
  totalPoints: number;
}

export interface TrustedContact {
  id: string;
  contact_name: string;
  contact_email: string;
  relationship: string;
  created_at: string;
}

export interface ReviewRequestItem {
  id: string;
  contact_id: string;
  scan_id: string;
  contact_name: string;
  contact_email: string;
  relationship: string;
  scan_title: string;
  risk_score: number;
  risk_level: RiskLevel;
  scan_input_text: string;
  scan_summary: string;
  consent_granted: number;
  note: string;
  status: 'pending' | 'responded';
  response: 'looks_suspicious' | 'needs_verification' | 'unable_to_determine' | null;
  response_note: string | null;
  created_at: string;
  responded_at: string | null;
}

export interface PaymentContextPayload {
  amount: number;
  recipientType: 'individual' | 'merchant' | 'customer_care' | 'employer' | 'government' | 'family';
  purpose:
    | 'purchase'
    | 'bill_payment'
    | 'refund_claim'
    | 'kyc_update'
    | 'verification_fee'
    | 'prize_claim'
    | 'family_transfer'
    | 'investment'
    | 'other';
  source: 'official_app' | 'in_person' | 'sms' | 'whatsapp' | 'phone_call' | 'email' | 'social_media';
  isKnown: boolean;
  isUrgent: boolean;
  isPressured: boolean;
  involvesSensitiveHook: boolean;
  asksForPinOrQrToReceive: boolean;
  asksToInstallApp: boolean;
  notes: string;
  explanationLanguage: LangCode;
  saveToHistory?: boolean;
}
