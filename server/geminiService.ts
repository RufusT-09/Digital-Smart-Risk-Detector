import { GoogleGenAI } from '@google/genai';
import type {
  AskAnswerResponse,
  ComparisonDimension,
  ComparisonResult,
  EvidenceHighlight,
  PageSegment,
  PermissionAnalysisResult,
  PossibleConsequence,
  QuestionItem,
  StructuredSummarySection,
} from '../src/types/gotcha.ts';
import { verifyQuoteInDocument } from './evidenceMatcher.ts';

const MODEL_NAME = 'gemini-helium';
const MAX_DOC_CHARS_FOR_AI = 65000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim().length === 0) {
    throw new Error(
      'GEMINI_API_KEY is not configured on the server. Please add your Gemini API key in Settings > Secrets and try again.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function callWithRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isRetryable =
        msg.includes('429') ||
        msg.includes('503') ||
        msg.includes('500') ||
        msg.toLowerCase().includes('timeout') ||
        msg.toLowerCase().includes('unavailable');
      if (!isRetryable || attempt === retries) {
        break;
      }
      const delayMs = 600 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

function safeParseJson<T>(rawText: string | undefined, contextLabel: string): T {
  const text = (rawText || '').trim();
  if (!text) {
    throw new Error(`Received an empty AI response during ${contextLabel}. Please try again.`);
  }
  const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    throw new Error(`Could not parse structured output from the AI model during ${contextLabel}.`);
  }
}

export interface DocumentAiOutput {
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
  suggestedQuestions: string[];
}

export async function analyzeDocumentWithGemini(
  documentTitle: string,
  segments: PageSegment[],
  fullText: string
): Promise<{ output: DocumentAiOutput; truncated: boolean }> {
  const ai = getGeminiClient();
  const truncated = fullText.length > MAX_DOC_CHARS_FOR_AI;
  const docForPrompt = truncated
    ? fullText.slice(0, MAX_DOC_CHARS_FOR_AI) +
      '\n\n[Note: Document exceeded single-pass analysis window and was truncated beyond this point.]'
    : fullText;

  const systemInstruction = `You are GOTCHA, an evidence-based Digital Decision Awareness Assistant.
Your mission is to help everyday people understand what they are agreeing to BEFORE they click accept.

STRICT RULES:
1. You are an informational assistant, NOT a lawyer or financial adviser. Never present interpretations as legal advice.
2. Never classify a document overall as simply "safe" or "unsafe". Explain specific conditions, trade-offs, and evidence.
3. Base EVERY finding strictly on the supplied document text. NEVER invent prices, clauses, fees, or privacy practices.
4. For every original_clause / originalClause field, COPY the exact verbatim sentence from the supplied document so it can be matched programmatically. Do not paraphrase quotes.
5. If a topic is absent from the document, explicitly write "Not found in the supplied text."
6. When wording is vague or open-ended, explicitly point out the ambiguity.
7. Use careful, non-absolutist language for consequences: "may", "could", "according to the supplied clause".
8. Preserve exceptions and conditions — do not omit them to make summaries shorter.
9. Respond strictly in the requested JSON schema.`;

  const prompt = `Analyze the following document titled "${documentTitle}".

SUPPLIED DOCUMENT:
${docForPrompt}

Return a complete JSON report containing:
1. overallSummary: Clear, plain-English 2-4 sentence overview of what this agreement is about and the key things to notice.
2. structuredSummary: Exactly 10 sections covering in order:
   - id: "purpose", label: "Main purpose of the agreement"
   - id: "info_collected", label: "Information collected"
   - id: "data_sharing", label: "Data-sharing conditions"
   - id: "renewal", label: "Subscription and renewal terms"
   - id: "payment", label: "Payment conditions"
   - id: "cancellation", label: "Cancellation rules"
   - id: "refund", label: "Refund policies"
   - id: "restrictions", label: "Restrictions"
   - id: "exceptions", label: "Exceptions"
   - id: "important_conditions", label: "Important conditions"
   Keep exceptions and conditions intact. If absent, set foundInText to false and summary to "Not found in the supplied text."
3. importantConditions: 3 to 7 concise takeaways with sourceRef (e.g., "Page 1" or "Section 2").
4. evidenceHighlights: 4 to 10 high-value clauses from the document. Every item MUST include:
   - category: one of "Financial & Billing", "Automatic Renewal", "Cancellation & Refunds", "Privacy & Data Sharing", "Rights & Liability", "Restrictions & Exceptions", "Ambiguous Wording", "General Condition"
   - title: short plain-English title (4-8 words)
   - originalClause: EXACT verbatim sentence copied from the document
   - explanation: plain-English meaning
   - whyItMatters: why a reader may want to pay attention
   - whatToCheck: specific concrete thing the user should check before agreeing
   - sourcePageOrSection: e.g. "Page 1" or "Section 2"
   - confidenceOrUncertainty: note if wording is clear or ambiguous/open-ended
   - attentionLevel: "high", "medium", or "info"
5. possibleConsequences: 3 to 6 "What happens if I agree?" entries using careful wording ("may", "could", "according to the supplied clause"), each grounded in an EXACT originalClause from the document.
6. questionsToAsk: 5 to 8 practical questions users should consider or ask before agreeing, tailored to the actual clauses in this document (with contextClause, whyAsk, category, sourceRef).
7. suggestedQuestions: 5 short example questions a user could ask about this specific document in Ask GOTCHA.`;

  const interaction = await callWithRetry(() =>
    ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            overallSummary: { type: 'string' },
            structuredSummary: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  label: { type: 'string' },
                  summary: { type: 'string' },
                  foundInText: { type: 'boolean' },
                  sourceRef: { type: 'string' },
                },
                required: ['id', 'label', 'summary', 'foundInText', 'sourceRef'],
              },
            },
            importantConditions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  detail: { type: 'string' },
                  sourceRef: { type: 'string' },
                },
                required: ['title', 'detail', 'sourceRef'],
              },
            },
            evidenceHighlights: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  category: { type: 'string' },
                  title: { type: 'string' },
                  originalClause: { type: 'string' },
                  explanation: { type: 'string' },
                  whyItMatters: { type: 'string' },
                  whatToCheck: { type: 'string' },
                  sourcePageOrSection: { type: 'string' },
                  confidenceOrUncertainty: { type: 'string' },
                  attentionLevel: { type: 'string' },
                },
                required: [
                  'category',
                  'title',
                  'originalClause',
                  'explanation',
                  'whyItMatters',
                  'whatToCheck',
                  'sourcePageOrSection',
                  'confidenceOrUncertainty',
                  'attentionLevel',
                ],
              },
            },
            possibleConsequences: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  scenario: { type: 'string' },
                  likelihoodNote: { type: 'string' },
                  originalClause: { type: 'string' },
                  sourceRef: { type: 'string' },
                },
                required: ['scenario', 'likelihoodNote', 'originalClause', 'sourceRef'],
              },
            },
            questionsToAsk: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  question: { type: 'string' },
                  contextClause: { type: 'string' },
                  whyAsk: { type: 'string' },
                  category: { type: 'string' },
                  sourceRef: { type: 'string' },
                },
                required: ['question', 'contextClause', 'whyAsk', 'category', 'sourceRef'],
              },
            },
            suggestedQuestions: {
              type: 'array',
              items: { type: 'string' },
            },
          },
          required: [
            'overallSummary',
            'structuredSummary',
            'importantConditions',
            'evidenceHighlights',
            'possibleConsequences',
            'questionsToAsk',
            'suggestedQuestions',
          ],
        },
      },
    })
  );

  const raw = safeParseJson<DocumentAiOutput>(interaction.output_text, 'document analysis');

  const validCategories = new Set<EvidenceHighlight['category']>([
    'Financial & Billing',
    'Automatic Renewal',
    'Cancellation & Refunds',
    'Privacy & Data Sharing',
    'Rights & Liability',
    'Restrictions & Exceptions',
    'Ambiguous Wording',
    'General Condition',
  ]);

  // Verify every single quote programmatically against the actual supplied document
  const verifiedHighlights: EvidenceHighlight[] = (raw.evidenceHighlights || []).map((item, idx) => {
    const match = verifyQuoteInDocument(item.originalClause, segments, item.sourcePageOrSection || 'Supplied Text');
    const normalizedCat = validCategories.has(item.category) ? item.category : 'General Condition';
    const level: EvidenceHighlight['attentionLevel'] =
      item.attentionLevel === 'high' || item.attentionLevel === 'medium' || item.attentionLevel === 'info'
        ? item.attentionLevel
        : 'medium';

    return {
      id: `hl-${idx + 1}`,
      category: normalizedCat,
      title: item.title || 'Key Clause',
      originalClause: item.originalClause || '',
      explanation: item.explanation || '',
      whyItMatters: item.whyItMatters || '',
      whatToCheck: item.whatToCheck || '',
      sourcePageOrSection: match.verified ? match.sourceRef : item.sourcePageOrSection || 'Unverified reference',
      confidenceOrUncertainty: match.verified
        ? item.confidenceOrUncertainty || 'Quote matched in the supplied document.'
        : 'Quote wording could not be matched verbatim to the supplied document — treat as an AI paraphrase and inspect the original file directly.',
      verifiedInDocument: match.verified,
      attentionLevel: level,
    };
  });

  const verifiedConsequences: PossibleConsequence[] = (raw.possibleConsequences || []).map((item) => {
    const match = verifyQuoteInDocument(item.originalClause, segments, item.sourceRef || 'Supplied Text');
    return {
      scenario: item.scenario,
      likelihoodNote: item.likelihoodNote,
      originalClause: item.originalClause,
      sourceRef: match.verified ? match.sourceRef : item.sourceRef || 'Unverified reference',
      verifiedInDocument: match.verified,
    };
  });

  const normalizedQuestions: QuestionItem[] = (raw.questionsToAsk || []).map((q, idx) => ({
    id: `q-${idx + 1}`,
    question: q.question,
    contextClause: q.contextClause,
    whyAsk: q.whyAsk,
    category: q.category || 'General',
    sourceRef: q.sourceRef || 'Supplied Document',
  }));

  return {
    truncated,
    output: {
      overallSummary: raw.overallSummary || 'Not found in the supplied text.',
      structuredSummary: raw.structuredSummary || [],
      importantConditions: raw.importantConditions || [],
      evidenceHighlights: verifiedHighlights,
      possibleConsequences: verifiedConsequences,
      questionsToAsk: normalizedQuestions,
      suggestedQuestions: (raw.suggestedQuestions || []).slice(0, 6),
    },
  };
}

export async function askGotchaQuestion(
  question: string,
  segments: PageSegment[],
  fullText: string
): Promise<AskAnswerResponse> {
  const ai = getGeminiClient();
  const docForPrompt = fullText.slice(0, MAX_DOC_CHARS_FOR_AI);

  const systemInstruction = `You are Ask GOTCHA, an evidence-grounded Q&A assistant.
Answer the user's question USING ONLY the supplied document text as your primary source.

STRICT RULES:
1. If the answer cannot be found in the supplied document, set foundInDocument to false and answer EXACTLY:
   "I couldn't find sufficient information about this in the supplied document."
2. Never fabricate policies, amounts, refund rights, or hidden clauses.
3. For every supporting quote, copy the exact verbatim sentence from the document.
4. Use careful language ("according to the supplied clause", "may", "could") and note any ambiguity.
5. You are providing informational clarity, not legal or financial advice.`;

  const prompt = `SUPPLIED DOCUMENT:
${docForPrompt}

USER QUESTION:
${question}

Return JSON with:
- answer: clear plain-English answer (or exact refusal if not found)
- foundInDocument: boolean
- supportingQuotes: array of { quote, sourceRef } copied verbatim from the document (empty if not found)
- uncertaintyNote: explain any ambiguity, missing exception, or limitation in the wording.`;

  const interaction = await callWithRetry(() =>
    ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            answer: { type: 'string' },
            foundInDocument: { type: 'boolean' },
            supportingQuotes: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  quote: { type: 'string' },
                  sourceRef: { type: 'string' },
                },
                required: ['quote', 'sourceRef'],
              },
            },
            uncertaintyNote: { type: 'string' },
          },
          required: ['answer', 'foundInDocument', 'supportingQuotes', 'uncertaintyNote'],
        },
      },
    })
  );

  const parsed = safeParseJson<{
    answer: string;
    foundInDocument: boolean;
    supportingQuotes: Array<{ quote: string; sourceRef: string }>;
    uncertaintyNote: string;
  }>(interaction.output_text, 'Ask GOTCHA');

  const verifiedQuotes = (parsed.supportingQuotes || []).map((sq) => {
    const match = verifyQuoteInDocument(sq.quote, segments, sq.sourceRef || 'Supplied Text');
    return {
      quote: sq.quote,
      sourceRef: match.verified ? match.sourceRef : sq.sourceRef || 'Unverified reference',
      verifiedInDocument: match.verified,
    };
  });

  return {
    question,
    answer: parsed.foundInDocument
      ? parsed.answer
      : "I couldn't find sufficient information about this in the supplied document.",
    foundInDocument: Boolean(parsed.foundInDocument),
    supportingQuotes: parsed.foundInDocument ? verifiedQuotes : [],
    uncertaintyNote: parsed.uncertaintyNote || '',
  };
}

export async function analyzePermissionDecision(
  title: string,
  decisionType: string,
  userInput: string
): Promise<PermissionAnalysisResult> {
  const ai = getGeminiClient();

  const systemInstruction = `You are GOTCHA's Digital Decision Awareness Assistant.
Help users understand everyday digital prompts: app permission requests, free-trial popups, subscription conditions, online shopping return policies, privacy notices, or digital agreements.

STRICT RULES:
1. NEVER claim to inspect actual device permissions, hidden app code, or real-world company behavior beyond the text provided.
2. Explain what the supplied wording generally means, what it could permit, common reasons services request it, and what the user should verify before accepting.
3. Use careful language ("may", "could", "generally permits", "according to the supplied wording").
4. Clearly list what information is missing or ambiguous in the prompt.
5. Never declare something "safe" or "unsafe" — give balanced awareness.`;

  const prompt = `Decision category: ${decisionType}
Title: ${title}
Supplied wording:
${userInput}

Return structured JSON covering plainMeaning, generallyPermits, commonReasons, possibleConsequences, whatToCheckBeforeProceeding, ambiguousOrMissingInfo, and questionsToAsk.`;

  const interaction = await callWithRetry(() =>
    ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            plainMeaning: { type: 'string' },
            generallyPermits: { type: 'array', items: { type: 'string' } },
            commonReasons: { type: 'array', items: { type: 'string' } },
            possibleConsequences: { type: 'array', items: { type: 'string' } },
            whatToCheckBeforeProceeding: { type: 'array', items: { type: 'string' } },
            ambiguousOrMissingInfo: { type: 'array', items: { type: 'string' } },
            questionsToAsk: { type: 'array', items: { type: 'string' } },
          },
          required: [
            'plainMeaning',
            'generallyPermits',
            'commonReasons',
            'possibleConsequences',
            'whatToCheckBeforeProceeding',
            'ambiguousOrMissingInfo',
            'questionsToAsk',
          ],
        },
      },
    })
  );

  const parsed = safeParseJson<{
    plainMeaning: string;
    generallyPermits: string[];
    commonReasons: string[];
    possibleConsequences: string[];
    whatToCheckBeforeProceeding: string[];
    ambiguousOrMissingInfo: string[];
    questionsToAsk: string[];
  }>(interaction.output_text, 'permission analysis');

  return {
    title: title || decisionType,
    decisionType,
    userInput,
    analyzedAt: new Date().toISOString(),
    plainMeaning: parsed.plainMeaning,
    generallyPermits: parsed.generallyPermits || [],
    commonReasons: parsed.commonReasons || [],
    possibleConsequences: parsed.possibleConsequences || [],
    whatToCheckBeforeProceeding: parsed.whatToCheckBeforeProceeding || [],
    ambiguousOrMissingInfo: parsed.ambiguousOrMissingInfo || [],
    questionsToAsk: parsed.questionsToAsk || [],
    importantNotice:
      'Based solely on the text you supplied. GOTCHA does not inspect your device, actual OS permission grants, or an app’s live background behavior.',
  };
}

export async function compareDocumentsWithGemini(
  titleA: string,
  textA: string,
  titleB: string,
  textB: string
): Promise<Omit<ComparisonResult, 'costReportA' | 'costReportB' | 'privacyReportA' | 'privacyReportB'>> {
  const ai = getGeminiClient();

  const halfLimit = 28000;
  const docA = textA.slice(0, halfLimit);
  const docB = textB.slice(0, halfLimit);

  const systemInstruction = `You are GOTCHA's Risk Comparison Assistant.
Compare two agreements objectively side-by-side.

STRICT RULES:
1. Never automatically declare one agreement "safer" or "better" overall when information is incomplete or involves different trade-offs.
2. Compare all 8 required dimensions accurately:
   - Subscription prices
   - Automatic renewal
   - Cancellation conditions
   - Refund restrictions
   - Additional fees
   - Data collection
   - Third-party sharing
   - Important contractual conditions
3. Quote short exact clauses for each side when available, or write "Not found in the supplied text."
4. Set status to "difference", "similar", or "incomplete".
5. Highlight what information is missing from either document.`;

  const prompt = `AGREEMENT A — ${titleA}:
${docA}

AGREEMENT B — ${titleB}:
${docB}

Return structured JSON comparing both agreements across all 8 dimensions, plus overallObservation, completenessNote, keyTradeoffs, and questionsBeforeChoosing.`;

  const interaction = await callWithRetry(() =>
    ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            overallObservation: { type: 'string' },
            completenessNote: { type: 'string' },
            dimensions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  dimension: { type: 'string' },
                  agreementA: { type: 'string' },
                  agreementAClause: { type: 'string' },
                  agreementB: { type: 'string' },
                  agreementBClause: { type: 'string' },
                  differenceNote: { type: 'string' },
                  status: { type: 'string' },
                },
                required: [
                  'dimension',
                  'agreementA',
                  'agreementAClause',
                  'agreementB',
                  'agreementBClause',
                  'differenceNote',
                  'status',
                ],
              },
            },
            keyTradeoffs: { type: 'array', items: { type: 'string' } },
            questionsBeforeChoosing: { type: 'array', items: { type: 'string' } },
          },
          required: [
            'overallObservation',
            'completenessNote',
            'dimensions',
            'keyTradeoffs',
            'questionsBeforeChoosing',
          ],
        },
      },
    })
  );

  const parsed = safeParseJson<{
    overallObservation: string;
    completenessNote: string;
    dimensions: ComparisonDimension[];
    keyTradeoffs: string[];
    questionsBeforeChoosing: string[];
  }>(interaction.output_text, 'agreement comparison');

  const normalizedDimensions: ComparisonDimension[] = (parsed.dimensions || []).map((d) => ({
    ...d,
    status: d.status === 'difference' || d.status === 'similar' || d.status === 'incomplete' ? d.status : 'incomplete',
  }));

  return {
    titleA,
    titleB,
    analyzedAt: new Date().toISOString(),
    overallObservation: parsed.overallObservation,
    completenessNote: parsed.completenessNote,
    dimensions: normalizedDimensions,
    keyTradeoffs: parsed.keyTradeoffs || [],
    questionsBeforeChoosing: parsed.questionsBeforeChoosing || [],
    disclaimer:
      'GOTCHA compares only the supplied text for informational awareness. It does not recommend or declare one agreement legally safer than another.',
  };
}
