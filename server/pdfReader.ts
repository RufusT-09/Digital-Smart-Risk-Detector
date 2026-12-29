import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import type { PageSegment } from '../src/types/gotcha.ts';

export interface PdfExtractionResult {
  pages: PageSegment[];
  fullText: string;
  pageCount: number;
  wordCount: number;
  charCount: number;
}

/**
 * Normalizes messy PDF line breaks while keeping clear paragraph/sentence separation.
 */
function cleanExtractedText(raw: string): string {
  return raw
    .replace(/\u00a0/g, ' ')
    .replace(/[\t\r]+/g, ' ')
    .replace(/ {2,}/g, ' ')
    .replace(/(\w)-\s+(\w)/g, '$1$2')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Verifies PDF magic bytes (%PDF-) to guard against renamed non-PDF uploads.
 */
export function hasPdfMagicBytes(buffer: Buffer): boolean {
  if (!buffer || buffer.length < 5) {
    return false;
  }
  const header = buffer.subarray(0, 5).toString('ascii');
  return header === '%PDF-';
}

/**
 * Extracts text page-by-page from a PDF buffer using pdfjs-dist.
 * Preserves explicit page references ([Page N]) for evidence attribution.
 */
export async function extractPdfText(buffer: Buffer): Promise<PdfExtractionResult> {
  if (!buffer || buffer.length === 0) {
    throw new Error('The uploaded PDF file is empty.');
  }

  if (!hasPdfMagicBytes(buffer)) {
    throw new Error('Invalid PDF format. Please upload a valid PDF document.');
  }

  const uint8Array = new Uint8Array(buffer);

  let pdfDocument: Awaited<ReturnType<typeof pdfjsLib.getDocument>['promise']>;
  try {
    const loadingTask = pdfjsLib.getDocument({
      data: uint8Array,
      useSystemFonts: true,
      disableFontFace: true,
      verbosity: 0,
    });
    pdfDocument = await loadingTask.promise;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (message.toLowerCase().includes('password')) {
      throw new Error(
        'This PDF appears to be password-protected. Please upload an unlocked PDF or paste the text directly.'
      );
    }
    throw new Error('Unable to read this PDF document. The file may be corrupted or unsupported.');
  }

  const pageCount = pdfDocument.numPages;
  if (pageCount === 0) {
    throw new Error('This PDF contains no pages.');
  }

  const pages: PageSegment[] = [];
  const fullParts: string[] = [];

  for (let pageNum = 1; pageNum <= pageCount; pageNum++) {
    const page = await pdfDocument.getPage(pageNum);
    const textContent = await page.getTextContent();

    let lastY: number | null = null;
    const lines: string[] = [];
    let currentLine = '';

    for (const item of textContent.items) {
      if (!('str' in item)) continue;
      const textItem = item as { str: string; transform?: number[]; hasEOL?: boolean };
      const y = Array.isArray(textItem.transform) ? textItem.transform[5] : null;

      if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
        if (currentLine.trim()) {
          lines.push(currentLine.trim());
        }
        currentLine = textItem.str;
      } else {
        currentLine += (currentLine && textItem.str && !currentLine.endsWith(' ') ? ' ' : '') + textItem.str;
      }

      if (textItem.hasEOL) {
        if (currentLine.trim()) {
          lines.push(currentLine.trim());
        }
        currentLine = '';
        lastY = null;
      } else {
        lastY = y;
      }
    }

    if (currentLine.trim()) {
      lines.push(currentLine.trim());
    }

    const cleanedPageText = cleanExtractedText(lines.join('\n'));
    pages.push({
      pageNumber: pageNum,
      label: `Page ${pageNum}`,
      text: cleanedPageText,
    });

    if (cleanedPageText.length > 0) {
      fullParts.push(`[Page ${pageNum}]\n${cleanedPageText}`);
    }
  }

  const fullText = fullParts.join('\n\n').trim();
  const wordCount = fullText ? fullText.split(/\s+/).filter(Boolean).length : 0;

  if (wordCount < 5) {
    throw new Error(
      'No readable text could be extracted from this PDF. It may be a scanned image PDF without embedded text. Please paste the text directly instead.'
    );
  }

  return {
    pages,
    fullText,
    pageCount,
    wordCount,
    charCount: fullText.length,
  };
}

/**
 * Splits plain pasted text into logical labeled sections while keeping exact wording.
 */
export function segmentPlainText(rawText: string): PageSegment[] {
  const cleaned = rawText.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (!cleaned) return [];

  const blocks = cleaned.split(/\n{2,}/).filter((b) => b.trim().length > 0);
  const segments: PageSegment[] = [];
  let buffer = '';
  let sectionIndex = 1;

  for (const block of blocks) {
    if (buffer.length + block.length > 2200 && buffer.length > 0) {
      segments.push({
        pageNumber: sectionIndex,
        label: `Section ${sectionIndex}`,
        text: buffer.trim(),
      });
      sectionIndex++;
      buffer = block;
    } else {
      buffer = buffer ? `${buffer}\n\n${block}` : block;
    }
  }

  if (buffer.trim()) {
    segments.push({
      pageNumber: sectionIndex,
      label: segments.length === 0 ? 'Supplied Text' : `Section ${sectionIndex}`,
      text: buffer.trim(),
    });
  }

  return segments;
}
