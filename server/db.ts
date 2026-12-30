import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DATA_DIR = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'upi_sentinel.db');

export const db = new DatabaseSync(DB_PATH);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    preferred_language TEXT NOT NULL DEFAULT 'en',
    privacy_auto_save INTEGER NOT NULL DEFAULT 1,
    share_consent_default INTEGER NOT NULL DEFAULT 1,
    is_demo INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS scan_history (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    scan_type TEXT NOT NULL,
    title TEXT NOT NULL,
    input_text TEXT NOT NULL,
    input_language TEXT NOT NULL DEFAULT 'en',
    explanation_language TEXT NOT NULL DEFAULT 'en',
    risk_score INTEGER NOT NULL,
    risk_level TEXT NOT NULL,
    confidence TEXT NOT NULL,
    engine_mode TEXT NOT NULL,
    summary TEXT NOT NULL,
    detected_indicators_json TEXT NOT NULL,
    emotional_tactics_json TEXT NOT NULL,
    warning_signs_json TEXT NOT NULL,
    recommendation TEXT NOT NULL,
    context_json TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS trusted_contacts (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    contact_name TEXT NOT NULL,
    contact_email TEXT NOT NULL,
    relationship TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS review_requests (
    id TEXT PRIMARY KEY,
    sender_id TEXT NOT NULL,
    contact_id TEXT NOT NULL,
    scan_id TEXT NOT NULL,
    consent_granted INTEGER NOT NULL DEFAULT 1,
    note TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending',
    response TEXT,
    response_note TEXT,
    created_at TEXT NOT NULL,
    responded_at TEXT,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (contact_id) REFERENCES trusted_contacts(id) ON DELETE CASCADE,
    FOREIGN KEY (scan_id) REFERENCES scan_history(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS learning_progress (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    scenario_id TEXT NOT NULL,
    selected_answer INTEGER NOT NULL,
    is_correct INTEGER NOT NULL,
    score INTEGER NOT NULL,
    completed_at TEXT NOT NULL,
    UNIQUE(user_id, scenario_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_scan_history_user ON scan_history(user_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_trusted_contacts_user ON trusted_contacts(user_id);
  CREATE INDEX IF NOT EXISTS idx_review_requests_sender ON review_requests(sender_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_learning_progress_user ON learning_progress(user_id);
`);

// Non-destructive column migration for Explainable AI Risk Score & Phrase Highlighter
const scanCols = db.prepare('PRAGMA table_info(scan_history)').all() as Array<{ name: string }>;
if (!scanCols.some((c) => c.name === 'risk_breakdown_json')) {
  db.exec('ALTER TABLE scan_history ADD COLUMN risk_breakdown_json TEXT;');
}
if (!scanCols.some((c) => c.name === 'highlighted_phrases_json')) {
  db.exec('ALTER TABLE scan_history ADD COLUMN highlighted_phrases_json TEXT;');
}

export const DEMO_USER_ID = 'demo-user-sentinel-001';

export function ensureDemoUserSeeded(): void {
  const existing = db.prepare('SELECT id FROM users WHERE id = ?').get(DEMO_USER_ID) as
    | { id: string }
    | undefined;

  if (!existing) {
    // Demo account is only accessible via /api/auth/demo (never password login)
    const unusableHash = `demo_locked:${crypto.randomBytes(32).toString('hex')}`;
    const now = new Date().toISOString();
    db.prepare(`
      INSERT INTO users (id, full_name, email, password_hash, preferred_language, privacy_auto_save, share_consent_default, is_demo, created_at)
      VALUES (?, ?, ?, ?, 'en', 1, 1, 1, ?)
    `).run(DEMO_USER_ID, 'Ananya Raman (Demo)', 'demo@upisentinel.example', unusableHash, now);
  }

  const scanCount = db
    .prepare('SELECT COUNT(*) as cnt FROM scan_history WHERE user_id = ?')
    .get(DEMO_USER_ID) as { cnt: number };

  if (scanCount.cnt === 0) {
    const now = Date.now();
    const hoursAgo = (h: number) => new Date(now - h * 3600 * 1000).toISOString();

    const demoScans = [
      {
        id: 'demo-scan-001',
        scan_type: 'message',
        title: '[Demo] Fake KYC Account Suspension SMS',
        input_text:
          'URGENT: Your bank account will be blocked in 15 minutes because your KYC is expired. Click http://kyc-update-alert.example/verify and share your OTP to reactivate immediately.',
        input_language: 'en',
        explanation_language: 'en',
        risk_score: 94,
        risk_level: 'HIGH',
        confidence: 'High',
        engine_mode: 'rule_fallback',
        summary:
          'Fictional demo alert exhibiting classic KYC urgency, account-block threats, a suspicious link, and an OTP theft request.',
        detected_indicators: [
          'KYC expiration claim',
          'Account suspension threat',
          'OTP sharing request',
          'Unverified external link',
        ],
        emotional_tactics: [
          {
            category: 'Fear',
            detected: true,
            snippet: 'Your bank account will be blocked',
            explanation: 'Creates anxiety about losing access to essential funds.',
            whySuspicious: 'Banks do not threaten sudden 15-minute account lockouts by SMS.',
          },
          {
            category: 'Urgency',
            detected: true,
            snippet: 'in 15 minutes',
            explanation: 'Forces rushed decisions before you can verify independently.',
            whySuspicious: 'Short countdown timers are designed to bypass critical thinking.',
          },
          {
            category: 'Threat',
            detected: true,
            snippet: 'will be blocked',
            explanation: 'Threatens immediate penalty for non-compliance.',
            whySuspicious: 'Legitimate notices provide official branch or app timelines.',
          },
        ],
        warning_signs: [
          'Requests OTP via unofficial link',
          'Uses artificial 15-minute deadline',
          'Suspicious non-bank web address',
        ],
        recommendation:
          'Do not click the link or share any OTP. Open your official banking app directly or call the helpline printed on your debit card.',
        context_json: null,
        created_at: hoursAgo(2),
      },
      {
        id: 'demo-scan-002',
        scan_type: 'message',
        title: '[Demo] Fake Marketplace QR Refund Request',
        input_text:
          'Hi buyer, I am sending your Rs. 4,500 refund right now. Just open your UPI app, scan this QR code, and enter your UPI PIN to receive the money back into your account.',
        input_language: 'en',
        explanation_language: 'en',
        risk_score: 88,
        risk_level: 'HIGH',
        confidence: 'High',
        engine_mode: 'rule_fallback',
        summary:
          'Fictional demo scam attempting to reverse a refund flow by asking you to scan a QR code and enter your UPI PIN.',
        detected_indicators: [
          'QR code payment trap',
          'UPI PIN request',
          'Fake refund pretext',
        ],
        emotional_tactics: [
          {
            category: 'Trust',
            detected: true,
            snippet: 'Hi buyer, I am sending your Rs. 4,500 refund',
            explanation: 'Mimics a polite, routine customer refund interaction.',
            whySuspicious: 'Friendly wording hides a reversed debit transaction.',
          },
        ],
        warning_signs: [
          'UPI PIN is never required to receive money',
          'Scanning a QR code sends money out',
        ],
        recommendation:
          'Stop immediately. You never need to scan a QR code or enter a UPI PIN to receive a refund.',
        context_json: null,
        created_at: hoursAgo(9),
      },
      {
        id: 'demo-scan-003',
        scan_type: 'payment_context',
        title: '[Demo] Unknown Verification Fee Context',
        input_text:
          'Payment context: Rs. 2,999 to unknown individual for job registration verification fee requested via WhatsApp under urgent pressure.',
        input_language: 'en',
        explanation_language: 'en',
        risk_score: 79,
        risk_level: 'HIGH',
        confidence: 'High',
        engine_mode: 'rule_fallback',
        summary:
          'Fictional payment situation combining an unknown recipient, upfront verification fee, informal messaging source, and urgency.',
        detected_indicators: [
          'Unknown recipient',
          'Verification fee demand',
          'Informal messaging source',
          'Urgent pressure',
        ],
        emotional_tactics: [
          {
            category: 'Urgency',
            detected: true,
            snippet: 'Urgent payment pressure reported',
            explanation: 'Pressures you to pay before verifying the employer.',
            whySuspicious: 'Legitimate employers never demand upfront UPI fees.',
          },
        ],
        warning_signs: [
          'Upfront fee requested for refund or verification',
          'Recipient is unknown and reached via WhatsApp',
        ],
        recommendation:
          'Pause the transfer and verify the organization through its official career portal or landline.',
        context_json: JSON.stringify({
          amount: 2999,
          recipientType: 'individual',
          purpose: 'verification_fee',
          source: 'whatsapp',
          isKnown: false,
          isUrgent: true,
          isPressured: true,
          involvesSensitiveHook: true,
        }),
        created_at: hoursAgo(20),
      },
      {
        id: 'demo-scan-004',
        scan_type: 'message',
        title: '[Demo] Cashback Reward WhatsApp Notice',
        input_text:
          'Congratulations! You won a Rs. 5,000 festive cashback reward. Pay Rs. 49 processing fee today to unlock your prize voucher before midnight.',
        input_language: 'en',
        explanation_language: 'en',
        risk_score: 64,
        risk_level: 'MEDIUM',
        confidence: 'Medium',
        engine_mode: 'rule_fallback',
        summary:
          'Fictional promotional lure mixing a surprise reward claim with a small upfront fee and deadline pressure.',
        detected_indicators: [
          'Unexpected prize or reward claim',
          'Upfront fee demand',
          'Deadline pressure',
        ],
        emotional_tactics: [
          {
            category: 'Reward',
            detected: true,
            snippet: 'won a Rs. 5,000 festive cashback reward',
            explanation: 'Triggers excitement to distract from an upfront payment request.',
            whySuspicious: 'Legitimate cashback rewards are credited automatically without fees.',
          },
          {
            category: 'Urgency',
            detected: true,
            snippet: 'before midnight',
            explanation: 'Adds scarcity to discourage checking official offers.',
            whySuspicious: 'Artificial cut-offs are common in reward scams.',
          },
        ],
        warning_signs: [
          'Small fee required to unlock a larger prize',
          'Unsolicited winner notification',
        ],
        recommendation:
          'Check inside your payment app Rewards section directly. Never pay a fee to claim cashback.',
        context_json: null,
        created_at: hoursAgo(34),
      },
      {
        id: 'demo-scan-005',
        scan_type: 'screenshot',
        title: '[Demo] Electricity Bill Reminder Screenshot',
        input_text:
          'Dear Consumer, your monthly electricity bill of Rs. 1,420 for Service No. 0421-XXXX is due on 12 Jan. Please pay via the official utility portal or authorized UPI app. Helpline: 1912.',
        input_language: 'en',
        explanation_language: 'en',
        risk_score: 14,
        risk_level: 'LOW',
        confidence: 'Medium',
        engine_mode: 'rule_fallback',
        summary:
          'Fictional routine billing reminder without suspicious links, threats, OTP demands, or personal payment requests.',
        detected_indicators: ['Routine bill reminder'],
        emotional_tactics: [],
        warning_signs: [
          'Low score does not guarantee authenticity — always verify inside the official utility app.',
        ],
        recommendation:
          'Pay only through your saved official biller or verified utility app. Never call phone numbers from unsolicited SMS screenshots.',
        context_json: null,
        created_at: hoursAgo(50),
      },
      {
        id: 'demo-scan-006',
        scan_type: 'message',
        title: '[Demo] Legitimate Debit Alert Notification',
        input_text:
          'Alert: Rs. 650.00 debited from A/c XX4821 on 28-Dec via UPI to GreenMart Grocery. If not done by you, report immediately to your official bank helpline. Never share OTP or PIN with anyone.',
        input_language: 'en',
        explanation_language: 'en',
        risk_score: 8,
        risk_level: 'LOW',
        confidence: 'High',
        engine_mode: 'rule_fallback',
        summary:
          'Fictional standard bank transaction alert with protective advice not to share credentials and no external action link.',
        detected_indicators: ['Standard protective security reminder'],
        emotional_tactics: [],
        warning_signs: [
          'Low score indicates no scam patterns were found, not guaranteed sender verification.',
        ],
        recommendation:
          'Confirm the transaction matches your purchase in your official bank statement.',
        context_json: null,
        created_at: hoursAgo(72),
      },
    ];

    const insertScan = db.prepare(`
      INSERT INTO scan_history (
        id, user_id, scan_type, title, input_text, input_language, explanation_language,
        risk_score, risk_level, confidence, engine_mode, summary,
        detected_indicators_json, emotional_tactics_json, warning_signs_json,
        recommendation, context_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const s of demoScans) {
      insertScan.run(
        s.id,
        DEMO_USER_ID,
        s.scan_type,
        s.title,
        s.input_text,
        s.input_language,
        s.explanation_language,
        s.risk_score,
        s.risk_level,
        s.confidence,
        s.engine_mode,
        s.summary,
        JSON.stringify(s.detected_indicators),
        JSON.stringify(s.emotional_tactics),
        JSON.stringify(s.warning_signs),
        s.recommendation,
        s.context_json,
        s.created_at
      );
    }
  }

  const contactCount = db
    .prepare('SELECT COUNT(*) as cnt FROM trusted_contacts WHERE user_id = ?')
    .get(DEMO_USER_ID) as { cnt: number };

  if (contactCount.cnt === 0) {
    const now = new Date().toISOString();
    const insertContact = db.prepare(`
      INSERT INTO trusted_contacts (id, user_id, contact_name, contact_email, relationship, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    insertContact.run(
      'demo-contact-001',
      DEMO_USER_ID,
      'Karthik Raman',
      'karthik.raman@example.com',
      'Brother',
      now
    );
    insertContact.run(
      'demo-contact-002',
      DEMO_USER_ID,
      'Meera Krishnan',
      'meera.krishnan@example.com',
      'Mother',
      now
    );

    db.prepare(`
      INSERT INTO review_requests (
        id, sender_id, contact_id, scan_id, consent_granted, note, status, response, response_note, created_at, responded_at
      ) VALUES (?, ?, ?, ?, 1, ?, 'responded', ?, ?, ?, ?)
    `).run(
      'demo-review-001',
      DEMO_USER_ID,
      'demo-contact-001',
      'demo-scan-002',
      'Buyer asked me to scan a QR code to receive my refund. Please take a look.',
      'looks_suspicious',
      'Do not scan that QR code — entering UPI PIN always sends money out.',
      new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
      new Date(Date.now() - 7.5 * 3600 * 1000).toISOString()
    );
  }

  const progressCount = db
    .prepare('SELECT COUNT(*) as cnt FROM learning_progress WHERE user_id = ?')
    .get(DEMO_USER_ID) as { cnt: number };

  if (progressCount.cnt === 0) {
    const now = new Date().toISOString();
    const insertProgress = db.prepare(`
      INSERT INTO learning_progress (id, user_id, scenario_id, selected_answer, is_correct, score, completed_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    insertProgress.run('demo-lp-001', DEMO_USER_ID, 'sc-01', 2, 1, 100, now);
    insertProgress.run('demo-lp-002', DEMO_USER_ID, 'sc-02', 1, 1, 100, now);
  }
}
