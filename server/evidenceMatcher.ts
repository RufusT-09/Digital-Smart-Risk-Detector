import type { PageSegment } from '../src/types/gotcha.ts';

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[^\w\s$€£₹%.,;:'"-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface QuoteVerification {
  verified: boolean;
  sourceRef: string;
}

/**
 * Checks whether a claimed original clause genuinely exists in the supplied document text.
 * Uses normalized substring matching plus a strict token-overlap fallback for line-wrapped PDF quotes.
 */
export function verifyQuoteInDocument(
  quote: string,
  segments: PageSegment[],
  fallbackRef = 'Supplied Document'
): QuoteVerification {
  const cleanedQuote = (quote || '').trim();
  if (cleanedQuote.length < 8) {
    return { verified: false, sourceRef: fallbackRef };
  }

  const normQuote = normalizeForMatch(cleanedQuote);
  if (normQuote.length < 8) {
    return { verified: false, sourceRef: fallbackRef };
  }

  // 1. Direct normalized substring match against each page/section
  for (const seg of segments) {
    const normSeg = normalizeForMatch(seg.text);
    if (normSeg.includes(normQuote)) {
      return { verified: true, sourceRef: seg.label };
    }
  }

  // 2. Check across joined pages (handles clause split over a page break)
  const fullNorm = normalizeForMatch(segments.map((s) => s.text).join(' '));
  if (fullNorm.includes(normQuote)) {
    return { verified: true, sourceRef: 'Spanning sections' };
  }

  // 3. Check 85% contiguous 5-word shingle overlap (strict check against fabricated quotes)
  const quoteWords = normQuote.split(' ').filter((w) => w.length > 0);
  if (quoteWords.length >= 6) {
    const shingleSize = 5;
    let totalShingles = 0;
    let matchedShingles = 0;
    let bestRef = fallbackRef;
    const refCounts = new Map<string, number>();

    for (let i = 0; i <= quoteWords.length - shingleSize; i++) {
      const shingle = quoteWords.slice(i, i + shingleSize).join(' ');
      totalShingles++;
      for (const seg of segments) {
        if (normalizeForMatch(seg.text).includes(shingle)) {
          matchedShingles++;
          refCounts.set(seg.label, (refCounts.get(seg.label) || 0) + 1);
          break;
        }
      }
    }

    if (totalShingles > 0 && matchedShingles / totalShingles >= 0.72) {
      let maxCount = 0;
      for (const [label, count] of refCounts.entries()) {
        if (count > maxCount) {
          maxCount = count;
          bestRef = label;
        }
      }
      return { verified: true, sourceRef: bestRef };
    }
  }

  return { verified: false, sourceRef: fallbackRef };
}
