import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { z } from 'zod';
import {
  analyzePaymentContext,
  analyzeTextRules,
  type LangCode,
  type StructuredAnalysisResult,
} from './server/analyzer.ts';
import {
  getTokenTtlHours,
  hashPassword,
  loadUserById,
  optionalAuth,
  requireAuth,
  signToken,
  verifyPassword,
  type AuthedRequest,
} from './server/auth.ts';
import {
  DAILY_TIPS,
  DEMO_MESSAGES,
  LEARNING_SCENARIOS,
  SCAM_PATTERNS,
} from './server/content.ts';
import { DEMO_USER_ID, db, ensureDemoUserSeeded } from './server/db.ts';
import { enrichAnalysisWithGemini, extractTextWithGeminiOcr } from './server/gemini.ts';

ensureDemoUserSeeded();

const app = express();
app.use(express.json({ limit: '8mb' }));

// Security response headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

const langSchema = z.enum(['en', 'ta', 'hi']);

const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters.').max(80),
  email: z.string().trim().email('Please enter a valid email address.').max(120),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(128),
  termsAccepted: z.literal(true, {
    message: 'You must agree to the Terms and Privacy Policy to create an account.',
  }),
  preferredLanguage: langSchema.optional(),
});

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.').max(120),
  password: z.string().min(1, 'Please enter your password.').max(128),
  rememberMe: z.boolean().optional().default(false),
});

const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.').max(120),
});

const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2).max(80).optional(),
  preferredLanguage: langSchema.optional(),
  privacyAutoSave: z.boolean().optional(),
  shareConsentDefault: z.boolean().optional(),
});

const analyzeMessageSchema = z.object({
  text: z.string().trim().min(5).max(4000),
  inputLanguage: langSchema.optional(),
  explanationLanguage: langSchema.default('en'),
  scanType: z.enum(['message', 'screenshot', 'emotion']).default('message'),
  saveToHistory: z.boolean().default(false),
  title: z.string().trim().max(140).optional(),
});

const paymentContextSchema = z.object({
  amount: z.number().finite().min(1).max(100000000),
  recipientType: z.enum([
    'individual',
    'merchant',
    'customer_care',
    'employer',
    'government',
    'family',
  ]),
  purpose: z.enum([
    'purchase',
    'bill_payment',
    'refund_claim',
    'kyc_update',
    'verification_fee',
    'prize_claim',
    'family_transfer',
    'investment',
    'other',
  ]),
  source: z.enum([
    'official_app',
    'in_person',
    'sms',
    'whatsapp',
    'phone_call',
    'email',
    'social_media',
  ]),
  isKnown: z.boolean(),
  isUrgent: z.boolean(),
  isPressured: z.boolean(),
  involvesSensitiveHook: z.boolean(),
  asksForPinOrQrToReceive: z.boolean().optional().default(false),
  asksToInstallApp: z.boolean().optional().default(false),
  notes: z.string().trim().max(1500).optional(),
  explanationLanguage: langSchema.default('en'),
  saveToHistory: z.boolean().default(false),
});

const ocrSchema = z.object({
  imageBase64: z.string().min(20),
  mimeType: z.enum(['image/png', 'image/jpeg']),
});

const saveHistorySchema = z.object({
  scanType: z.enum(['message', 'screenshot', 'payment_context', 'emotion']),
  title: z.string().trim().min(2).max(140),
  inputText: z.string().trim().min(1).max(5000),
  result: z.object({
    risk_score: z.number().min(0).max(100),
    risk_level: z.enum(['LOW', 'MEDIUM', 'HIGH']),
    confidence: z.enum(['Low', 'Medium', 'High']),
    engine_mode: z.enum(['gemini_ai', 'rule_fallback']),
    summary: z.string(),
    detected_indicators: z.array(z.string()),
    emotional_tactics: z.array(z.unknown()),
    warning_signs: z.array(z.string()),
    recommendation: z.string(),
    input_language: langSchema.optional(),
    explanation_language: langSchema.optional(),
<<<<<<< HEAD
=======
    risk_breakdown: z.unknown().optional(),
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  }),
  contextJson: z.string().max(4000).nullable().optional(),
});

const contactSchema = z.object({
  contactName: z.string().trim().min(2).max(80),
  contactEmail: z.string().trim().email().max(120),
  relationship: z.string().trim().min(2).max(40),
});

const reviewRequestSchema = z.object({
  contactId: z.string().trim().min(1).max(80),
  scanId: z.string().trim().min(1).max(80),
  consentGranted: z.boolean(),
  note: z.string().trim().max(500).optional().default(''),
});

const reviewRespondSchema = z.object({
  response: z.enum(['looks_suspicious', 'needs_verification', 'unable_to_determine']),
  responseNote: z.string().trim().max(400).optional().default(''),
});

const learningSubmitSchema = z.object({
  scenarioId: z.string().trim().min(1).max(40),
  selectedAnswer: z.number().int().min(0).max(3),
});

function saveScanRecord(
  userId: string,
  scanType: string,
  title: string,
  inputText: string,
  result: StructuredAnalysisResult,
  contextJson: string | null = null
): string {
  const id = `scan-${crypto.randomUUID()}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO scan_history (
      id, user_id, scan_type, title, input_text, input_language, explanation_language,
      risk_score, risk_level, confidence, engine_mode, summary,
      detected_indicators_json, emotional_tactics_json, warning_signs_json,
<<<<<<< HEAD
      recommendation, context_json, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
=======
      recommendation, context_json, risk_breakdown_json, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  `).run(
    id,
    userId,
    scanType,
    title.slice(0, 140),
    inputText.slice(0, 5000),
    result.input_language,
    result.explanation_language,
    Math.round(result.risk_score),
    result.risk_level,
    result.confidence,
    result.engine_mode,
    result.summary,
    JSON.stringify(result.detected_indicators),
    JSON.stringify(result.emotional_tactics),
    JSON.stringify(result.warning_signs),
    result.recommendation,
    contextJson,
<<<<<<< HEAD
=======
    result.risk_breakdown ? JSON.stringify(result.risk_breakdown) : null,
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
    now
  );
  return id;
}

function mapScanRow(row: Record<string, unknown>) {
  const safeParse = (val: unknown, fallback: unknown) => {
    try {
      return typeof val === 'string' ? JSON.parse(val) : fallback;
    } catch {
      return fallback;
    }
  };
<<<<<<< HEAD
  return {
    id: row.id as string,
    scan_type: row.scan_type as string,
    title: row.title as string,
    input_text: row.input_text as string,
    input_language: row.input_language as LangCode,
    explanation_language: row.explanation_language as LangCode,
=======
  const scanType = row.scan_type as string;
  const inputText = row.input_text as string;
  const inputLanguage = (row.input_language === 'ta' || row.input_language === 'hi' ? row.input_language : 'en') as LangCode;
  const explanationLanguage = (row.explanation_language === 'ta' || row.explanation_language === 'hi' ? row.explanation_language : 'en') as LangCode;
  const context = safeParse(row.context_json, null);

  let riskBreakdown = safeParse(row.risk_breakdown_json, null);
  if (!riskBreakdown) {
    // Deterministically reconstruct breakdown for legacy/seeded scan rows so History always shows Explainable AI Risk Score.
    if (scanType === 'payment_context' && context && typeof context === 'object') {
      riskBreakdown = analyzePaymentContext(
        context as Parameters<typeof analyzePaymentContext>[0],
        explanationLanguage
      ).risk_breakdown;
    } else {
      riskBreakdown = analyzeTextRules(
        inputText,
        inputLanguage,
        explanationLanguage,
        scanType === 'screenshot' ? 'screenshot' : 'message'
      ).risk_breakdown;
    }
  }

  return {
    id: row.id as string,
    scan_type: scanType,
    title: row.title as string,
    input_text: inputText,
    input_language: inputLanguage,
    explanation_language: explanationLanguage,
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
    risk_score: Number(row.risk_score),
    risk_level: row.risk_level as 'LOW' | 'MEDIUM' | 'HIGH',
    confidence: row.confidence as string,
    engine_mode: row.engine_mode as string,
    summary: row.summary as string,
    detected_indicators: safeParse(row.detected_indicators_json, []) as string[],
    emotional_tactics: safeParse(row.emotional_tactics_json, []) as Array<Record<string, unknown>>,
    warning_signs: safeParse(row.warning_signs_json, []) as string[],
    recommendation: row.recommendation as string,
<<<<<<< HEAD
    context: safeParse(row.context_json, null),
=======
    context,
    risk_breakdown: riskBreakdown,
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
    created_at: row.created_at as string,
  };
}

function isValidImageMagicBytes(buffer: Buffer, mimeType: 'image/png' | 'image/jpeg'): boolean {
  if (buffer.length < 12) return false;
  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
}

// ---------- AUTH ROUTES ----------

app.post('/api/auth/register', (req: Request, res: Response) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    res.status(400).json({
      error: firstIssue || 'Please provide a valid name, email, password (8+ characters), and accept the Terms and Privacy Policy.',
    });
    return;
  }
  const email = parsed.data.email.toLowerCase();
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }
  const id = `usr-${crypto.randomUUID()}`;
  const passwordHash = hashPassword(parsed.data.password);
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO users (id, full_name, email, password_hash, preferred_language, privacy_auto_save, share_consent_default, is_demo, created_at)
    VALUES (?, ?, ?, ?, ?, 1, 1, 0, ?)
  `).run(id, parsed.data.fullName, email, passwordHash, parsed.data.preferredLanguage || 'en', now);

  const user = loadUserById(id);
  const token = signToken(id, false);
  res.status(201).json({ token, user, expiresInHours: getTokenTtlHours(false) });
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    res.status(400).json({ error: firstIssue || 'Please enter a valid email and password.' });
    return;
  }
  const email = parsed.data.email.toLowerCase();
  const row = db
    .prepare('SELECT id, password_hash, is_demo FROM users WHERE email = ?')
    .get(email) as { id: string; password_hash: string; is_demo: number } | undefined;

  if (!row || row.is_demo || !verifyPassword(parsed.data.password, row.password_hash)) {
    res.status(401).json({ error: 'Incorrect email or password.' });
    return;
  }
  const rememberMe = Boolean(parsed.data.rememberMe);
  const user = loadUserById(row.id);
  const token = signToken(row.id, rememberMe);
  res.json({ token, user, expiresInHours: getTokenTtlHours(rememberMe) });
});

app.post('/api/auth/forgot-password', (req: Request, res: Response) => {
  const parsed = forgotPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  // Never reveal whether the email exists in the database.
  res.json({
    accepted: true,
    emailDeliveryConfigured: false,
    message:
      'Password reset emails are not configured in this prototype environment. No email was sent. Please contact your administrator or create a new account to continue.',
  });
});

app.post('/api/auth/logout', (_req: Request, res: Response) => {
  res.json({ loggedOut: true });
});

app.post('/api/auth/demo', (_req: Request, res: Response) => {
  ensureDemoUserSeeded();
  const user = loadUserById(DEMO_USER_ID);
  if (!user) {
    res.status(500).json({ error: 'Demo mode could not be initialized.' });
    return;
  }
  const token = signToken(DEMO_USER_ID, false);
  res.json({ token, user, expiresInHours: getTokenTtlHours(false) });
});

app.get('/api/auth/me', requireAuth, (req: AuthedRequest, res: Response) => {
  res.json({ user: req.user });
});

app.patch('/api/auth/profile', requireAuth, (req: AuthedRequest, res: Response) => {
  const parsed = profileUpdateSchema.safeParse(req.body);
  if (!parsed.success || !req.user) {
    res.status(400).json({ error: 'Invalid profile update payload.' });
    return;
  }
  const nextName = parsed.data.fullName ?? req.user.full_name;
  const nextLang = parsed.data.preferredLanguage ?? req.user.preferred_language;
  const nextAutoSave =
    parsed.data.privacyAutoSave !== undefined
      ? parsed.data.privacyAutoSave ? 1 : 0
      : req.user.privacy_auto_save ? 1 : 0;
  const nextConsent =
    parsed.data.shareConsentDefault !== undefined
      ? parsed.data.shareConsentDefault ? 1 : 0
      : req.user.share_consent_default ? 1 : 0;

  db.prepare(`
    UPDATE users
    SET full_name = ?, preferred_language = ?, privacy_auto_save = ?, share_consent_default = ?
    WHERE id = ?
  `).run(nextName, nextLang, nextAutoSave, nextConsent, req.user.id);

  res.json({ user: loadUserById(req.user.id) });
});

// ---------- CONTENT ROUTES ----------

app.get('/api/content/demo-messages', (_req: Request, res: Response) => {
  res.json({ messages: DEMO_MESSAGES, fictionalNotice: true });
});

app.get('/api/content/scam-patterns', (_req: Request, res: Response) => {
  res.json({ patterns: SCAM_PATTERNS });
});

app.get('/api/content/learning-scenarios', (_req: Request, res: Response) => {
  res.json({ scenarios: LEARNING_SCENARIOS });
});

// ---------- ANALYSIS ROUTES ----------

app.post('/api/analyze/message', optionalAuth, async (req: AuthedRequest, res: Response) => {
  const parsed = analyzeMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please paste a message between 5 and 4,000 characters.' });
    return;
  }

  const baseResult = analyzeTextRules(
    parsed.data.text,
    parsed.data.inputLanguage,
<<<<<<< HEAD
    parsed.data.explanationLanguage
=======
    parsed.data.explanationLanguage,
    parsed.data.scanType === 'screenshot' ? 'screenshot' : 'message'
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  );

  const enriched = await enrichAnalysisWithGemini(parsed.data.text, baseResult, 'message');

  let savedId: string | null = null;
  if (parsed.data.saveToHistory && req.user) {
    const title =
      parsed.data.title?.trim() ||
      parsed.data.text.slice(0, 62).replace(/\s+/g, ' ').trim();
    savedId = saveScanRecord(
      req.user.id,
      parsed.data.scanType,
      title,
      parsed.data.text,
      enriched,
      null
    );
  }

  res.json({ result: enriched, savedId });
});

app.post('/api/analyze/payment-context', optionalAuth, async (req: AuthedRequest, res: Response) => {
  const parsed = paymentContextSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please complete all payment context fields with valid values.' });
    return;
  }

  const { explanationLanguage, saveToHistory, ...ctx } = parsed.data;
  const baseResult = analyzePaymentContext(ctx, explanationLanguage);

  const summaryText = `Amount: INR ${ctx.amount}; Recipient: ${ctx.recipientType}; Known: ${ctx.isKnown}; Purpose: ${ctx.purpose}; Source: ${ctx.source}; Urgent: ${ctx.isUrgent}; Emotional pressure: ${ctx.isPressured}; KYC/Refund/Prize/Verification: ${ctx.involvesSensitiveHook}; PIN/QR to receive: ${ctx.asksForPinOrQrToReceive}; Remote app: ${ctx.asksToInstallApp}; Notes: ${ctx.notes || 'None'}`;

  const enriched = await enrichAnalysisWithGemini(summaryText, baseResult, 'payment_context');

  let savedId: string | null = null;
  if (saveToHistory && req.user) {
    const title = `INR ${ctx.amount.toLocaleString('en-IN')} · ${ctx.purpose.replace(/_/g, ' ')}`;
    savedId = saveScanRecord(
      req.user.id,
      'payment_context',
      title,
      summaryText,
      enriched,
      JSON.stringify(ctx)
    );
  }

  res.json({ result: enriched, savedId });
});

app.post('/api/analyze/ocr', async (req: Request, res: Response) => {
  const parsed = ocrSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid screenshot upload. Only PNG, JPG, and JPEG are supported.' });
    return;
  }

  const cleanedBase64 = parsed.data.imageBase64.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');
  const buffer = Buffer.from(cleanedBase64, 'base64');

  if (buffer.length > 5 * 1024 * 1024) {
    res.status(413).json({ error: 'Screenshot exceeds the 5 MB size limit.' });
    return;
  }

  if (!isValidImageMagicBytes(buffer, parsed.data.mimeType)) {
    res.status(400).json({ error: 'File contents do not match a valid PNG or JPEG image.' });
    return;
  }

  const visionResult = await extractTextWithGeminiOcr(cleanedBase64, parsed.data.mimeType);
  if (visionResult) {
    res.json({ text: visionResult.text, engine: 'gemini_vision' });
    return;
  }

  res.json({
    text: '',
    engine: 'client_tesseract_required',
    message: 'Run local Tesseract OCR in browser for text extraction.',
  });
});

// ---------- DASHBOARD STATS ----------

app.get('/api/dashboard/stats', optionalAuth, (req: AuthedRequest, res: Response) => {
  const langParam = req.query.lang;
  const lang: LangCode = langParam === 'ta' || langParam === 'hi' ? langParam : 'en';
  const tipIndex = new Date().getDate() % DAILY_TIPS[lang].length;
  const dailyTip = DAILY_TIPS[lang][tipIndex];

  if (!req.user) {
    res.json({
      authenticated: false,
      isDemo: false,
      totals: { total: 0, high: 0, medium: 0, low: 0 },
      recentScans: [],
      topPatterns: [],
      dailyTip,
    });
    return;
  }

  const rows = db
    .prepare('SELECT * FROM scan_history WHERE user_id = ? ORDER BY created_at DESC LIMIT 200')
    .all(req.user.id) as Array<Record<string, unknown>>;

  const mapped = rows.map(mapScanRow);
  const high = mapped.filter((r) => r.risk_level === 'HIGH').length;
  const medium = mapped.filter((r) => r.risk_level === 'MEDIUM').length;
  const low = mapped.filter((r) => r.risk_level === 'LOW').length;

  const patternCounts = new Map<string, number>();
  for (const r of mapped) {
    for (const ind of r.detected_indicators) {
      if (ind && ind !== 'Routine bill reminder' && ind !== 'Standard protective security reminder') {
        patternCounts.set(ind, (patternCounts.get(ind) || 0) + 1);
      }
    }
  }
  const topPatterns = Array.from(patternCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count }));

  res.json({
    authenticated: true,
    isDemo: req.user.is_demo,
    totals: { total: mapped.length, high, medium, low },
    recentScans: mapped.slice(0, 5),
    topPatterns,
    dailyTip,
  });
});

// ---------- SCAN HISTORY ROUTES ----------

app.get('/api/history', requireAuth, (req: AuthedRequest, res: Response) => {
  const userId = req.user!.id;
  const rows = db
    .prepare('SELECT * FROM scan_history WHERE user_id = ? ORDER BY created_at DESC')
    .all(userId) as Array<Record<string, unknown>>;
  res.json({ items: rows.map(mapScanRow) });
});

app.post('/api/history', requireAuth, (req: AuthedRequest, res: Response) => {
  const parsed = saveHistorySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid scan record payload.' });
    return;
  }
  const r = parsed.data.result;
  const id = saveScanRecord(
    req.user!.id,
    parsed.data.scanType,
    parsed.data.title,
    parsed.data.inputText,
    {
      risk_score: r.risk_score,
      risk_level: r.risk_level,
      confidence: r.confidence,
      engine_mode: r.engine_mode,
      summary: r.summary,
      detected_indicators: r.detected_indicators,
      indicator_details: [],
      emotional_tactics: r.emotional_tactics as StructuredAnalysisResult['emotional_tactics'],
      scam_techniques: [],
      suspicious_statements: [],
      warning_signs: r.warning_signs,
      recommendation: r.recommendation,
      uncertainty_note: '',
<<<<<<< HEAD
=======
      risk_breakdown: (r.risk_breakdown as StructuredAnalysisResult['risk_breakdown']) ?? undefined!,
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
      input_language: r.input_language || 'en',
      explanation_language: r.explanation_language || 'en',
    },
    parsed.data.contextJson ?? null
  );

  const created = db
    .prepare('SELECT * FROM scan_history WHERE id = ? AND user_id = ?')
    .get(id, req.user!.id) as Record<string, unknown>;

  res.status(201).json({ item: mapScanRow(created) });
});

app.get('/api/history/:id', requireAuth, (req: AuthedRequest, res: Response) => {
  const row = db
    .prepare('SELECT * FROM scan_history WHERE id = ? AND user_id = ?')
    .get(req.params.id, req.user!.id) as Record<string, unknown> | undefined;
  if (!row) {
    res.status(404).json({ error: 'Scan record not found.' });
    return;
  }
  res.json({ item: mapScanRow(row) });
});

app.delete('/api/history/:id', requireAuth, (req: AuthedRequest, res: Response) => {
  const result = db
    .prepare('DELETE FROM scan_history WHERE id = ? AND user_id = ?')
    .run(req.params.id, req.user!.id);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Scan record not found.' });
    return;
  }
  res.json({ deleted: true });
});

app.delete('/api/history', requireAuth, (req: AuthedRequest, res: Response) => {
  db.prepare('DELETE FROM scan_history WHERE user_id = ?').run(req.user!.id);
  res.json({ cleared: true });
});

// ---------- TRUSTED CIRCLE ROUTES ----------

app.get('/api/trusted-circle/contacts', requireAuth, (req: AuthedRequest, res: Response) => {
  const contacts = db
    .prepare('SELECT * FROM trusted_contacts WHERE user_id = ? ORDER BY created_at DESC')
    .all(req.user!.id);
  res.json({ contacts });
});

app.post('/api/trusted-circle/contacts', requireAuth, (req: AuthedRequest, res: Response) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please provide a valid name, email, and relationship.' });
    return;
  }
  const id = `tc-${crypto.randomUUID()}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO trusted_contacts (id, user_id, contact_name, contact_email, relationship, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, req.user!.id, parsed.data.contactName, parsed.data.contactEmail, parsed.data.relationship, now);

  const contact = db
    .prepare('SELECT * FROM trusted_contacts WHERE id = ? AND user_id = ?')
    .get(id, req.user!.id);
  res.status(201).json({ contact });
});

app.delete('/api/trusted-circle/contacts/:id', requireAuth, (req: AuthedRequest, res: Response) => {
  const result = db
    .prepare('DELETE FROM trusted_contacts WHERE id = ? AND user_id = ?')
    .run(req.params.id, req.user!.id);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Trusted contact not found.' });
    return;
  }
  res.json({ deleted: true });
});

app.get('/api/trusted-circle/reviews', requireAuth, (req: AuthedRequest, res: Response) => {
  const rows = db
    .prepare(`
      SELECT
        rr.*,
        tc.contact_name,
        tc.contact_email,
        tc.relationship,
        sh.title AS scan_title,
        sh.risk_score,
        sh.risk_level,
        sh.input_text AS scan_input_text,
        sh.summary AS scan_summary
      FROM review_requests rr
      JOIN trusted_contacts tc ON tc.id = rr.contact_id
      JOIN scan_history sh ON sh.id = rr.scan_id
      WHERE rr.sender_id = ?
      ORDER BY rr.created_at DESC
    `)
    .all(req.user!.id) as Array<Record<string, unknown>>;

  res.json({ reviews: rows, simulatedNotifications: true });
});

app.post('/api/trusted-circle/reviews', requireAuth, (req: AuthedRequest, res: Response) => {
  const parsed = reviewRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Select a valid contact and scan record to share.' });
    return;
  }
  if (!parsed.data.consentGranted) {
    res.status(400).json({ error: 'Explicit consent is required before sharing scan details.' });
    return;
  }

  const contact = db
    .prepare('SELECT id FROM trusted_contacts WHERE id = ? AND user_id = ?')
    .get(parsed.data.contactId, req.user!.id);
  const scan = db
    .prepare('SELECT id FROM scan_history WHERE id = ? AND user_id = ?')
    .get(parsed.data.scanId, req.user!.id);

  if (!contact || !scan) {
    res.status(404).json({ error: 'Selected contact or scan record was not found.' });
    return;
  }

  const id = `rev-${crypto.randomUUID()}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO review_requests (id, sender_id, contact_id, scan_id, consent_granted, note, status, created_at)
    VALUES (?, ?, ?, ?, 1, ?, 'pending', ?)
  `).run(id, req.user!.id, parsed.data.contactId, parsed.data.scanId, parsed.data.note, now);

  res.status(201).json({
    id,
    simulated: true,
    message: 'Simulated in-app review notification created.',
  });
});

app.post('/api/trusted-circle/reviews/:id/respond', requireAuth, (req: AuthedRequest, res: Response) => {
  const parsed = reviewRespondSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Choose a valid review response.' });
    return;
  }
  const existing = db
    .prepare('SELECT id FROM review_requests WHERE id = ? AND sender_id = ?')
    .get(req.params.id, req.user!.id);
  if (!existing) {
    res.status(404).json({ error: 'Review request not found.' });
    return;
  }
  const now = new Date().toISOString();
  db.prepare(`
    UPDATE review_requests
    SET status = 'responded', response = ?, response_note = ?, responded_at = ?
    WHERE id = ? AND sender_id = ?
  `).run(parsed.data.response, parsed.data.responseNote, now, req.params.id, req.user!.id);

  res.json({ updated: true });
});

// ---------- LEARNING CENTRE ROUTES ----------

app.get('/api/learning/progress', requireAuth, (req: AuthedRequest, res: Response) => {
  const rows = db
    .prepare('SELECT scenario_id, selected_answer, is_correct, score, completed_at FROM learning_progress WHERE user_id = ?')
    .all(req.user!.id) as Array<{
    scenario_id: string;
    selected_answer: number;
    is_correct: number;
    score: number;
    completed_at: string;
  }>;

  const totalPoints = rows.reduce((sum, r) => sum + r.score, 0);
  const correctCount = rows.filter((r) => Boolean(r.is_correct)).length;

  res.json({
    completed: rows.map((r) => ({
      scenarioId: r.scenario_id,
      selectedAnswer: r.selected_answer,
      isCorrect: Boolean(r.is_correct),
      score: r.score,
      completedAt: r.completed_at,
    })),
    totalScenarios: LEARNING_SCENARIOS.length,
    completedCount: rows.length,
    correctCount,
    totalPoints,
  });
});

app.post('/api/learning/submit', requireAuth, (req: AuthedRequest, res: Response) => {
  const parsed = learningSubmitSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid learning answer submission.' });
    return;
  }
  const scenario = LEARNING_SCENARIOS.find((s) => s.id === parsed.data.scenarioId);
  if (!scenario) {
    res.status(404).json({ error: 'Scenario not found.' });
    return;
  }

  const isCorrect = parsed.data.selectedAnswer === scenario.correctIndex;
  const score = isCorrect ? scenario.points : 0;
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO learning_progress (id, user_id, scenario_id, selected_answer, is_correct, score, completed_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id, scenario_id)
    DO UPDATE SET selected_answer = excluded.selected_answer, is_correct = excluded.is_correct, score = excluded.score, completed_at = excluded.completed_at
  `).run(`lp-${crypto.randomUUID()}`, req.user!.id, scenario.id, parsed.data.selectedAnswer, isCorrect ? 1 : 0, score, now);

  res.json({
    scenarioId: scenario.id,
    isCorrect,
    correctIndex: scenario.correctIndex,
    score,
    explanation: scenario.explanation,
    learningPoints: scenario.learningPoints,
  });
});

// Fallback 404 for unknown API routes
app.use('/api/*', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

async function startServer() {
  const port = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`UPI Sentinel server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
