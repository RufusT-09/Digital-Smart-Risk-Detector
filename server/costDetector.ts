import type { CostEstimates, CostItem, CostReport, PageSegment } from '../src/types/gotcha.ts';

interface SentenceEntry {
  sentence: string;
  sourceRef: string;
}

const CURRENCY_MAP: Record<string, string> = {
  $: 'USD',
  '€': 'EUR',
  '£': 'GBP',
  '₹': 'INR',
  '¥': 'JPY',
  USD: 'USD',
  EUR: 'EUR',
  GBP: 'GBP',
  INR: 'INR',
  AUD: 'AUD',
  CAD: 'CAD',
  SGD: 'SGD',
};

const SYMBOL_BY_CODE: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
  JPY: '¥',
  AUD: 'A$',
  CAD: 'C$',
  SGD: 'S$',
};

function formatCurrency(amount: number, currencyCode: string | null): string {
  const code = currencyCode || 'USD';
  const symbol = SYMBOL_BY_CODE[code] || `${code} `;
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${symbol}${formatted}`;
}

function splitIntoSentences(segments: PageSegment[]): SentenceEntry[] {
  const results: SentenceEntry[] = [];
  for (const seg of segments) {
    const normalized = seg.text.replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    const parts = normalized.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])/);
    for (const part of parts) {
      const s = part.trim();
      if (s.length >= 15) {
        results.push({ sentence: s, sourceRef: seg.label });
      }
    }
  }
  return results;
}

function parseFirstAmount(text: string): {
  raw: string;
  value: number;
  currency: string;
} | null {
  const patterns = [
    /([$€£₹¥])\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)/,
    /\b(USD|EUR|GBP|INR|AUD|CAD|SGD)\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\b/i,
    /(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\s?(USD|EUR|GBP|INR|AUD|CAD|SGD)\b/i,
  ];

  for (let i = 0; i < patterns.length; i++) {
    const match = text.match(patterns[i]);
    if (!match) continue;
    let rawToken = match[0];
    let currKey: string;
    let numStr: string;

    if (i === 2) {
      numStr = match[1];
      currKey = match[2].toUpperCase();
    } else {
      currKey = match[1].toUpperCase();
      numStr = match[2];
    }

    const numeric = parseFloat(numStr.replace(/,/g, ''));
    if (!Number.isFinite(numeric) || numeric < 0) continue;

    return {
      raw: rawToken.trim(),
      value: numeric,
      currency: CURRENCY_MAP[currKey] || currKey,
    };
  }
  return null;
}

function extractPercent(text: string): string | null {
  const m = text.match(/(\d+(?:\.\d+)?)\s?%/);
  return m ? `${m[1]}%` : null;
}

function detectBillingCycle(text: string): string {
  const lower = text.toLowerCase();
  if (/\b(per month|\/month|\/mo|monthly|each month|every month)\b/.test(lower)) return 'monthly';
  if (/\b(per year|\/year|\/yr|annual|annually|yearly|each year|every year)\b/.test(lower)) return 'yearly';
  if (/\b(per week|\/week|weekly|every week)\b/.test(lower)) return 'weekly';
  if (/\b(per quarter|quarterly|every 3 months)\b/.test(lower)) return 'quarterly';
  if (/\b(one-time|one time|upfront|single payment)\b/.test(lower)) return 'one-time';
  return 'not specified';
}

interface RuleSpec {
  type: CostItem['type'];
  label: string;
  regex: RegExp;
  note: string;
}

const RULES: RuleSpec[] = [
  {
    type: 'free_trial',
    label: 'Free trial period',
    regex: /\b(free trial|trial period|days? free|introductory period|no charge for the first)\b/i,
    note: 'Check the exact trial end date and whether payment details are billed automatically afterward.',
  },
  {
    type: 'auto_renewal',
    label: 'Automatic renewal',
    regex: /\b(auto-?renew(?:s|ed|al|ing)?|automatically renew(?:s|ed|al|ing)?|renews automatically|recurring billing|automatically charge(?:d|s)?)\b/i,
    note: 'Subscriptions with automatic renewal continue charging until you explicitly cancel.',
  },
  {
    type: 'cancellation_fee',
    label: 'Cancellation or early termination charge',
    regex: /\b(cancellation fee|early termination fee|termination charge|penalty for cancel(?:l)?ing|exit fee|break fee)\b/i,
    note: 'Leaving before the end of the commitment window may trigger an extra charge.',
  },
  {
    type: 'late_fee',
    label: 'Late payment or overdue charge',
    regex: /\b(late[- ]payment fee|late fee|overdue fee|interest (?:of|at)|grace period.*charge|past[- ]due)\b/i,
    note: 'Missed or delayed payments may accumulate additional fees or interest.',
  },
  {
    type: 'processing_fee',
    label: 'Processing, handling, or convenience fee',
    regex: /\b(processing fee|service fee|administrative fee|admin fee|convenience fee|transaction fee|platform fee|foreign exchange fee|setup fee|activation fee)\b/i,
    note: 'Separate fees may be added on top of the headline price.',
  },
  {
    type: 'deposit',
    label: 'Security deposit or refundable hold',
    regex: /\b(security deposit|damage deposit|cleaning fee|booking deposit|authorization hold|refundable deposit)\b/i,
    note: 'Verify what conditions apply to refunds or deductions from this deposit.',
  },
  {
    type: 'monthly_fee',
    label: 'Monthly subscription or recurring fee',
    regex: /\b(?:monthly|per month|\/month|\/mo|each month|every month)\b/i,
    note: 'Recurring monthly charge identified in the supplied wording.',
  },
  {
    type: 'yearly_fee',
    label: 'Annual subscription or yearly fee',
    regex: /\b(?:annual(?:ly)?|yearly|per year|\/year|\/yr|each year|every year)\b/i,
    note: 'Annual charge identified in the supplied wording.',
  },
  {
    type: 'weekly_fee',
    label: 'Weekly charge',
    regex: /\b(?:weekly|per week|\/week|every week)\b/i,
    note: 'Weekly charges add up to 52 billing cycles per year.',
  },
  {
    type: 'one_time_fee',
    label: 'One-time or upfront payment',
    regex: /\b(one-?time (?:fee|payment|charge)|upfront (?:fee|payment|cost)|registration fee|initiation fee|enrollment fee)\b/i,
    note: 'One-time upfront fee separate from recurring billing.',
  },
];

export function detectHiddenCosts(segments: PageSegment[]): CostReport {
  const sentences = splitIntoSentences(segments);
  const detectedItems: CostItem[] = [];
  const seenKeys = new Set<string>();

  let hasFreeTrial = false;
  let hasAutoRenewal = false;
  let hasCancellationFee = false;
  let hasLateFee = false;
  let hasProcessingFee = false;

  let detectedCurrency: string | null = null;
  let monthlyFeeVal: number | null = null;
  let yearlyFeeVal: number | null = null;
  let weeklyFeeVal: number | null = null;
  let oneTimeTotal = 0;
  let hasOneTimeAmount = false;
  let extraFeesTotal = 0;
  let hasExtraFeeAmount = false;
  let freeTrialAmountMentioned = false;

  for (const entry of sentences) {
    const s = entry.sentence;
    const amountInfo = parseFirstAmount(s);
    const pct = extractPercent(s);

    for (const rule of RULES) {
      if (!rule.regex.test(s)) continue;

      // Avoid capturing generic "annual review" or "monthly emails" unless money/fee/billing/subscription is present
      if (
        (rule.type === 'monthly_fee' || rule.type === 'yearly_fee' || rule.type === 'weekly_fee') &&
        !amountInfo &&
        !/\b(fee|charge|price|cost|bill(?:ed|ing)?|pay(?:ment)?|subscription|plan|membership|dues|rent)\b/i.test(s)
      ) {
        continue;
      }

      const dedupeKey = `${rule.type}::${s.slice(0, 72).toLowerCase()}`;
      if (seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);

      if (rule.type === 'free_trial') hasFreeTrial = true;
      if (rule.type === 'auto_renewal') hasAutoRenewal = true;
      if (rule.type === 'cancellation_fee') hasCancellationFee = true;
      if (rule.type === 'late_fee') hasLateFee = true;
      if (rule.type === 'processing_fee') hasProcessingFee = true;

      if (amountInfo && !detectedCurrency) {
        detectedCurrency = amountInfo.currency;
      }

      const billingCycle = detectBillingCycle(s);
      let amountText = 'Amount not specified';
      let numericAmount: number | null = null;

      if (amountInfo) {
        amountText = amountInfo.raw;
        numericAmount = amountInfo.value;
      } else if (pct) {
        amountText = `${pct} (exact dollar amount not specified)`;
      }

      // Accumulate conservative calculations strictly when explicit numeric amounts exist
      if (rule.type === 'free_trial' && amountInfo) {
        freeTrialAmountMentioned = true;
        // e.g. "$0 for 14 days, then $19.99/month"
        if (billingCycle === 'monthly' && monthlyFeeVal === null && amountInfo.value > 0) {
          monthlyFeeVal = amountInfo.value;
        }
      } else if (rule.type === 'monthly_fee' && amountInfo && monthlyFeeVal === null && amountInfo.value > 0) {
        monthlyFeeVal = amountInfo.value;
      } else if (rule.type === 'yearly_fee' && amountInfo && yearlyFeeVal === null && amountInfo.value > 0) {
        yearlyFeeVal = amountInfo.value;
      } else if (rule.type === 'weekly_fee' && amountInfo && weeklyFeeVal === null && amountInfo.value > 0) {
        weeklyFeeVal = amountInfo.value;
      } else if (rule.type === 'one_time_fee' && amountInfo) {
        oneTimeTotal += amountInfo.value;
        hasOneTimeAmount = true;
      } else if (
        (rule.type === 'processing_fee' || rule.type === 'deposit' || rule.type === 'cancellation_fee') &&
        amountInfo
      ) {
        // Note: cancellation fees are conditional; keep separate from guaranteed 12-month recurring total
        if (rule.type === 'processing_fee' || rule.type === 'deposit') {
          extraFeesTotal += amountInfo.value;
          hasExtraFeeAmount = true;
        }
      }

      detectedItems.push({
        id: `cost-${detectedItems.length + 1}`,
        type: rule.type,
        label: rule.label,
        amountText,
        numericAmount,
        currency: amountInfo?.currency ?? null,
        billingCycle,
        originalEvidence: s,
        sourceRef: entry.sourceRef,
        notes: rule.note,
      });
    }
  }

  // Build conservative, evidence-based estimates
  let estimatedMonthlyNumeric: number | null = null;
  let estimatedYearlyNumeric: number | null = null;
  const basisParts: string[] = [];

  if (monthlyFeeVal !== null) {
    estimatedMonthlyNumeric = monthlyFeeVal;
    estimatedYearlyNumeric = Number((monthlyFeeVal * 12).toFixed(2));
    basisParts.push(`monthly rate of ${formatCurrency(monthlyFeeVal, detectedCurrency)} × 12 months`);
  } else if (yearlyFeeVal !== null) {
    estimatedYearlyNumeric = yearlyFeeVal;
    estimatedMonthlyNumeric = Number((yearlyFeeVal / 12).toFixed(2));
    basisParts.push(`annual rate of ${formatCurrency(yearlyFeeVal, detectedCurrency)} ÷ 12 months`);
  } else if (weeklyFeeVal !== null) {
    estimatedYearlyNumeric = Number((weeklyFeeVal * 52).toFixed(2));
    estimatedMonthlyNumeric = Number(((weeklyFeeVal * 52) / 12).toFixed(2));
    basisParts.push(`weekly rate of ${formatCurrency(weeklyFeeVal, detectedCurrency)} × 52 weeks`);
  }

  let initialPaymentNumeric: number | null = null;
  if (hasFreeTrial && !hasOneTimeAmount && !hasExtraFeeAmount) {
    initialPaymentNumeric = 0;
  } else if (hasOneTimeAmount) {
    initialPaymentNumeric = oneTimeTotal + (hasExtraFeeAmount ? extraFeesTotal : 0);
  } else if (hasExtraFeeAmount) {
    initialPaymentNumeric = extraFeesTotal + (monthlyFeeVal ?? yearlyFeeVal ?? 0);
  } else if (monthlyFeeVal !== null && !freeTrialAmountMentioned) {
    initialPaymentNumeric = monthlyFeeVal;
  } else if (yearlyFeeVal !== null) {
    initialPaymentNumeric = yearlyFeeVal;
  }

  const additionalChargesNumeric =
    hasOneTimeAmount || hasExtraFeeAmount ? Number((oneTimeTotal + extraFeesTotal).toFixed(2)) : null;

  let totalEstimated12MonthNumeric: number | null = null;
  if (estimatedYearlyNumeric !== null) {
    totalEstimated12MonthNumeric = Number(
      (estimatedYearlyNumeric + (additionalChargesNumeric ?? 0)).toFixed(2)
    );
    if (additionalChargesNumeric !== null && additionalChargesNumeric > 0) {
      basisParts.push(`plus ${formatCurrency(additionalChargesNumeric, detectedCurrency)} in upfront/processing/deposit charges`);
    }
  } else if (additionalChargesNumeric !== null) {
    totalEstimated12MonthNumeric = additionalChargesNumeric;
    basisParts.push('sum of specified one-time/additional charges only (no recurring rate specified)');
  }

  const hasSufficientData =
    estimatedMonthlyNumeric !== null ||
    estimatedYearlyNumeric !== null ||
    additionalChargesNumeric !== null;

  const estimates: CostEstimates = {
    currency: detectedCurrency,
    initialPaymentText:
      initialPaymentNumeric !== null
        ? hasFreeTrial && initialPaymentNumeric === 0
          ? `${formatCurrency(0, detectedCurrency)} (free trial)`
          : formatCurrency(initialPaymentNumeric, detectedCurrency)
        : 'Amount not specified',
    initialPaymentNumeric,
    estimatedMonthlyText:
      estimatedMonthlyNumeric !== null
        ? formatCurrency(estimatedMonthlyNumeric, detectedCurrency)
        : 'Amount not specified',
    estimatedMonthlyNumeric,
    estimatedYearlyText:
      estimatedYearlyNumeric !== null
        ? formatCurrency(estimatedYearlyNumeric, detectedCurrency)
        : 'Amount not specified',
    estimatedYearlyNumeric,
    additionalChargesText:
      additionalChargesNumeric !== null
        ? formatCurrency(additionalChargesNumeric, detectedCurrency)
        : hasCancellationFee || hasLateFee || hasProcessingFee
          ? 'Amount not specified (conditional fees mentioned)'
          : 'Not found in supplied text',
    additionalChargesNumeric,
    totalEstimated12MonthText:
      totalEstimated12MonthNumeric !== null
        ? formatCurrency(totalEstimated12MonthNumeric, detectedCurrency)
        : 'Amount not specified',
    totalEstimated12MonthNumeric,
    calculationBasis:
      basisParts.length > 0
        ? `Estimated from supplied figures: ${basisParts.join('; ')}. Conditional penalties (such as late or cancellation fees) are excluded from the recurring estimate.`
        : 'Insufficient numerical pricing data found in the supplied document to calculate a total estimate.',
    hasSufficientData,
  };

  return {
    detectedItems,
    estimates,
    hasFreeTrial,
    hasAutoRenewal,
    hasCancellationFee,
    hasLateFee,
    hasProcessingFee,
  };
}
