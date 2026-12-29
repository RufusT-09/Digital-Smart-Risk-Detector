import express, { type Request, type Response, type NextFunction } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { extractPdfText, segmentPlainText } from './server/pdfReader.ts';
import { detectHiddenCosts } from './server/costDetector.ts';
import { detectPrivacyMap } from './server/privacyDetector.ts';
import {
  analyzeDocumentWithGemini,
  analyzePermissionDecision,
  askGotchaQuestion,
  compareDocumentsWithGemini,
} from './server/geminiService.ts';
import {
  COMPARE_SAMPLE_PAIRS,
  PERMISSION_PRESETS,
  SAMPLE_DOCUMENTS,
} from './server/sampleDocuments.ts';
import type { AnalysisResult, ComparisonResult } from './src/types/gotcha.ts';

dotenv.config();

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_TEXT_LENGTH = 150_000;
const PORT = Number(process.env.PORT) || 3000;
const DISCLAIMER =
  'GOTCHA is an informational awareness assistant, not a lawyer or financial adviser. Review the original clauses and consult a qualified professional for legal or financial decisions.';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 2,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const isPdfMime =
      file.mimetype === 'application/pdf' ||
      file.mimetype === 'application/x-pdf' ||
      file.mimetype === 'application/octet-stream';
    if (ext !== '.pdf' && !isPdfMime) {
      cb(new Error('Only PDF files (.pdf) are supported for file uploads.'));
      return;
    }
    cb(null, true);
  },
});

function formatApiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
  const lower = rawMessage.toLowerCase();

  if (rawMessage.includes('GEMINI_API_KEY is not configured')) {
    return { status: 503, message: rawMessage };
  }
  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message:
        'The Gemini API key was rejected or lacks permission. Please verify your key in Settings > Secrets.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429')) {
    return {
      status: 429,
      message: 'API rate limit or quota reached. Please wait a moment and try again.',
    };
  }
  if (lower.includes('file too large')) {
    return {
      status: 413,
      message: 'The uploaded file exceeds the 10 MB size limit. Please upload a smaller PDF or paste the text.',
    };
  }
  if (
    lower.includes('invalid pdf') ||
    lower.includes('empty') ||
    lower.includes('password-protected') ||
    lower.includes('no readable text') ||
    lower.includes('only pdf files') ||
    lower.includes('unable to read') ||
    lower.includes('too short') ||
    lower.includes('required')
  ) {
    return { status: 400, message: rawMessage };
  }
  return {
    status: 500,
    message: rawMessage || 'Unable to complete the analysis right now. Please try again.',
  };
}

async function runFullDocumentPipeline(params: {
  title: string;
  sourceType: 'pdf' | 'text';
  pages: ReturnType<typeof segmentPlainText>;
  fullText: string;
  pageCount: number;
  wordCount: number;
  charCount: number;
}): Promise<AnalysisResult> {
  const costReport = detectHiddenCosts(params.pages);
  const privacyReport = detectPrivacyMap(params.pages);
  const { output: aiOutput, truncated } = await analyzeDocumentWithGemini(
    params.title,
    params.pages,
    params.fullText
  );

  return {
    documentId: crypto.randomUUID(),
    documentTitle: params.title,
    sourceType: params.sourceType,
    pageCount: params.pageCount,
    wordCount: params.wordCount,
    charCount: params.charCount,
    analyzedAt: new Date().toISOString(),
    disclaimer: DISCLAIMER,
    overallSummary: aiOutput.overallSummary,
    structuredSummary: aiOutput.structuredSummary,
    importantConditions: aiOutput.importantConditions,
    evidenceHighlights: aiOutput.evidenceHighlights,
    possibleConsequences: aiOutput.possibleConsequences,
    questionsToAsk: aiOutput.questionsToAsk,
    costReport,
    privacyReport,
    suggestedQuestions: aiOutput.suggestedQuestions,
    rawTextPreview: params.fullText.slice(0, 1200),
    documentTextTruncated: truncated,
    fullText: params.fullText.slice(0, MAX_TEXT_LENGTH),
  };
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));

  // Lightweight health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  // Fictional sample documents & presets
  app.get('/api/samples', (_req: Request, res: Response) => {
    res.json({
      documents: SAMPLE_DOCUMENTS,
      comparePairs: COMPARE_SAMPLE_PAIRS,
      permissionPresets: PERMISSION_PRESETS,
    });
  });

  // Analyze uploaded PDF (kept strictly in memory; never persisted to disk)
  app.post('/api/analyze/pdf', upload.single('file'), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        res.status(400).json({ error: 'Please select a PDF file to upload.' });
        return;
      }

      const customTitle =
        typeof req.body?.title === 'string' && req.body.title.trim()
          ? req.body.title.trim().slice(0, 120)
          : path.basename(file.originalname || 'Uploaded Document', path.extname(file.originalname || '')).slice(0, 120);

      const extracted = await extractPdfText(file.buffer);
      const result = await runFullDocumentPipeline({
        title: customTitle || 'Uploaded PDF Agreement',
        sourceType: 'pdf',
        pages: extracted.pages,
        fullText: extracted.fullText,
        pageCount: extracted.pageCount,
        wordCount: extracted.wordCount,
        charCount: extracted.charCount,
      });

      res.json(result);
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Analyze pasted text
  app.post('/api/analyze/text', async (req: Request, res: Response) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const rawTitle = typeof req.body?.title === 'string' ? req.body.title.trim() : '';

      if (rawText.length < 30) {
        res.status(400).json({
          error: 'The supplied text is too short to analyze meaningfully. Please paste at least 30 characters of agreement text.',
        });
        return;
      }
      if (rawText.length > MAX_TEXT_LENGTH) {
        res.status(400).json({
          error: `Text exceeds the maximum supported length of ${MAX_TEXT_LENGTH.toLocaleString()} characters.`,
        });
        return;
      }

      const segments = segmentPlainText(rawText);
      const wordCount = rawText.split(/\s+/).filter(Boolean).length;
      const result = await runFullDocumentPipeline({
        title: rawTitle.slice(0, 120) || 'Pasted Agreement Text',
        sourceType: 'text',
        pages: segments,
        fullText: rawText,
        pageCount: segments.length,
        wordCount,
        charCount: rawText.length,
      });

      res.json(result);
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Module 3: Digital Decision & Permission Awareness Assistant
  app.post('/api/analyze/permissions', async (req: Request, res: Response) => {
    try {
      const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
      const decisionType =
        typeof req.body?.decisionType === 'string' && req.body.decisionType.trim()
          ? req.body.decisionType.trim().slice(0, 60)
          : 'App Permission';

      if (text.length < 10) {
        res.status(400).json({
          error: 'Please enter the permission description, offer wording, or policy text you want explained.',
        });
        return;
      }
      if (text.length > 20000) {
        res.status(400).json({
          error: 'Please shorten the permission or decision wording to under 20,000 characters.',
        });
        return;
      }

      const result = await analyzePermissionDecision(title || decisionType, decisionType, text);
      res.json(result);
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Feature 4: Ask GOTCHA interactive Q&A
  app.post('/api/ask', async (req: Request, res: Response) => {
    try {
      const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
      const documentText =
        typeof req.body?.documentText === 'string' ? req.body.documentText.trim() : '';

      if (question.length < 3) {
        res.status(400).json({ error: 'Please type a question about the document.' });
        return;
      }
      if (question.length > 1000) {
        res.status(400).json({ error: 'Please keep your question under 1,000 characters.' });
        return;
      }
      if (documentText.length < 20) {
        res.status(400).json({
          error: 'No document context was provided. Please analyze a document first.',
        });
        return;
      }

      const segments = segmentPlainText(documentText.slice(0, MAX_TEXT_LENGTH));
      const answer = await askGotchaQuestion(question, segments, documentText.slice(0, MAX_TEXT_LENGTH));
      res.json(answer);
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Feature 5: Risk Comparison Mode (supports text or PDF uploads for side A and side B)
  app.post(
    '/api/compare',
    upload.fields([
      { name: 'fileA', maxCount: 1 },
      { name: 'fileB', maxCount: 1 },
    ]),
    async (req: Request, res: Response) => {
      try {
        const files = req.files as Record<string, Express.Multer.File[]> | undefined;
        const fileA = files?.fileA?.[0];
        const fileB = files?.fileB?.[0];

        let titleA = typeof req.body?.titleA === 'string' ? req.body.titleA.trim() : '';
        let titleB = typeof req.body?.titleB === 'string' ? req.body.titleB.trim() : '';
        let textA = typeof req.body?.textA === 'string' ? req.body.textA.trim() : '';
        let textB = typeof req.body?.textB === 'string' ? req.body.textB.trim() : '';

        let pagesA = segmentPlainText(textA);
        let pagesB = segmentPlainText(textB);

        if (fileA) {
          const extractedA = await extractPdfText(fileA.buffer);
          textA = extractedA.fullText;
          pagesA = extractedA.pages;
          if (!titleA) {
            titleA = path.basename(fileA.originalname || 'Agreement A', path.extname(fileA.originalname || ''));
          }
        }
        if (fileB) {
          const extractedB = await extractPdfText(fileB.buffer);
          textB = extractedB.fullText;
          pagesB = extractedB.pages;
          if (!titleB) {
            titleB = path.basename(fileB.originalname || 'Agreement B', path.extname(fileB.originalname || ''));
          }
        }

        if (textA.length < 25 || textB.length < 25) {
          res.status(400).json({
            error: 'Please provide valid text or a readable PDF for both Agreement A and Agreement B.',
          });
          return;
        }

        const costReportA = detectHiddenCosts(pagesA);
        const costReportB = detectHiddenCosts(pagesB);
        const privacyReportA = detectPrivacyMap(pagesA);
        const privacyReportB = detectPrivacyMap(pagesB);

        const aiComparison = await compareDocumentsWithGemini(
          (titleA || 'Agreement A').slice(0, 100),
          textA,
          (titleB || 'Agreement B').slice(0, 100),
          textB
        );

        const result: ComparisonResult = {
          ...aiComparison,
          costReportA,
          costReportB,
          privacyReportA,
          privacyReportB,
        };

        res.json(result);
      } catch (err) {
        const { status, message } = formatApiError(err);
        res.status(status).json({ error: message });
      }
    }
  );

  // Multer and generic API error handler
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api/')) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
      return;
    }
    next(err);
  });

  // Vite dev middleware vs static production serving (lazy import vite so prod doesn't require it)
  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(process.cwd(), 'dist');

  if (!isProd || !fs.existsSync(distDir)) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch {
      if (fs.existsSync(distDir)) {
        app.use(express.static(distDir));
        app.get('*', (_req: Request, res: Response) => {
          res.sendFile(path.join(distDir, 'index.html'));
        });
      }
    }
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GOTCHA server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start GOTCHA server:', err);
  process.exit(1);
});
