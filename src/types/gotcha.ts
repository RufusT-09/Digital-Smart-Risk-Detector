export type InputSourceType = 'pdf' | 'text' | 'permission' | 'comparison';

export type CertaintyStatus = 'verified' | 'ambiguous' | 'unverified';

export type PrivacyStatus = 'mentioned' | 'not_found' | 'ambiguous';

export interface PageSegment {
  pageNumber: number;
  label: string;
  text: string;
}

export interface StructuredSummarySection {
  id: string;
  label: string;
  summary: string;
  foundInText: boolean;
  sourceRef: string;
}

export interface EvidenceHighlight {
  id: string;
  category:
    | 'Financial & Billing'
    | 'Automatic Renewal'
    | 'Cancellation & Refunds'
    | 'Privacy & Data Sharing'
    | 'Rights & Liability'
    | 'Restrictions & Exceptions'
    | 'Ambiguous Wording'
    | 'General Condition';
  title: string;
  originalClause: string;
  explanation: string;
  whyItMatters: string;
  whatToCheck: string;
  sourcePageOrSection: string;
  confidenceOrUncertainty: string;
  verifiedInDocument: boolean;
  attentionLevel: 'high' | 'medium' | 'info';
}

export interface PossibleConsequence {
  scenario: string;
  likelihoodNote: string;
  originalClause: string;
  sourceRef: string;
  verifiedInDocument: boolean;
}

export interface CostItem {
  id: string;
  type:
    | 'free_trial'
    | 'auto_renewal'
    | 'monthly_fee'
    | 'yearly_fee'
    | 'weekly_fee'
    | 'one_time_fee'
    | 'cancellation_fee'
    | 'late_fee'
    | 'processing_fee'
    | 'deposit'
    | 'other_fee';
  label: string;
  amountText: string;
  numericAmount: number | null;
  currency: string | null;
  billingCycle: string;
  originalEvidence: string;
  sourceRef: string;
  notes: string;
}

export interface CostEstimates {
  currency: string | null;
  initialPaymentText: string;
  initialPaymentNumeric: number | null;
  estimatedMonthlyText: string;
  estimatedMonthlyNumeric: number | null;
  estimatedYearlyText: string;
  estimatedYearlyNumeric: number | null;
  additionalChargesText: string;
  additionalChargesNumeric: number | null;
  totalEstimated12MonthText: string;
  totalEstimated12MonthNumeric: number | null;
  calculationBasis: string;
  hasSufficientData: boolean;
}

export interface CostReport {
  detectedItems: CostItem[];
  estimates: CostEstimates;
  hasFreeTrial: boolean;
  hasAutoRenewal: boolean;
  hasCancellationFee: boolean;
  hasLateFee: boolean;
  hasProcessingFee: boolean;
}

export interface PrivacyCategoryResult {
  id: string;
  category:
    | 'Location information'
    | 'Email addresses'
    | 'Contact information'
    | 'Device information'
    | 'Personal identification information'
    | 'Usage information'
    | 'Financial information'
    | 'Third-party data sharing';
  status: PrivacyStatus;
  summary: string;
  purposes: string[];
  thirdParties: string[];
  evidence: Array<{
    clause: string;
    sourceRef: string;
  }>;
}

export interface PrivacyMapReport {
  categories: PrivacyCategoryResult[];
  mentionedCount: number;
  ambiguousCount: number;
  notFoundCount: number;
  identifiedThirdParties: string[];
  identifiedPurposes: string[];
}

export interface QuestionItem {
  id: string;
  question: string;
  contextClause: string;
  whyAsk: string;
  category: string;
  sourceRef: string;
}

export interface AnalysisResult {
  documentId: string;
  documentTitle: string;
  sourceType: 'pdf' | 'text';
  pageCount: number;
  wordCount: number;
  charCount: number;
  analyzedAt: string;
  disclaimer: string;
  overallSummary: string;
  structuredSummary: StructuredSummarySection[];
  importantConditions: Array<{
    title: string;
    detail: string;
    sourceRef: string;
  }>;
  evidenceHighlights: EvidenceHighlight[];
  possibleConsequences: PossibleConsequence[];
  questionsToAsk: QuestionItem[];
  costReport: CostReport;
  privacyReport: PrivacyMapReport;
  suggestedQuestions: string[];
  rawTextPreview: string;
  documentTextTruncated: boolean;
  fullText: string;
}

export interface AskAnswerResponse {
  question: string;
  answer: string;
  foundInDocument: boolean;
  supportingQuotes: Array<{
    quote: string;
    sourceRef: string;
    verifiedInDocument: boolean;
  }>;
  uncertaintyNote: string;
}

export interface PermissionAnalysisResult {
  title: string;
  decisionType: string;
  userInput: string;
  analyzedAt: string;
  plainMeaning: string;
  generallyPermits: string[];
  commonReasons: string[];
  possibleConsequences: string[];
  whatToCheckBeforeProceeding: string[];
  ambiguousOrMissingInfo: string[];
  questionsToAsk: string[];
  importantNotice: string;
}

export interface ComparisonDimension {
  dimension: string;
  agreementA: string;
  agreementAClause: string;
  agreementB: string;
  agreementBClause: string;
  differenceNote: string;
  status: 'difference' | 'similar' | 'incomplete';
}

export interface ComparisonResult {
  titleA: string;
  titleB: string;
  analyzedAt: string;
  overallObservation: string;
  completenessNote: string;
  dimensions: ComparisonDimension[];
  keyTradeoffs: string[];
  questionsBeforeChoosing: string[];
  costReportA: CostReport;
  costReportB: CostReport;
  privacyReportA: PrivacyMapReport;
  privacyReportB: PrivacyMapReport;
  disclaimer: string;
}

export interface SampleDocument {
  id: string;
  title: string;
  category: string;
  description: string;
  text: string;
}

export interface CompareSamplePair {
  id: string;
  label: string;
  description: string;
  titleA: string;
  textA: string;
  titleB: string;
  textB: string;
}

export interface PermissionPreset {
  id: string;
  title: string;
  decisionType: string;
  description: string;
  text: string;
}
