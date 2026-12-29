import type {
  PageSegment,
  PrivacyCategoryResult,
  PrivacyMapReport,
  PrivacyStatus,
} from '../src/types/gotcha.ts';

interface SentenceEntry {
  sentence: string;
  sourceRef: string;
}

function splitSentences(segments: PageSegment[]): SentenceEntry[] {
  const entries: SentenceEntry[] = [];
  for (const seg of segments) {
    const clean = seg.text.replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    const parts = clean.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])/);
    for (const part of parts) {
      const s = part.trim();
      if (s.length >= 12) {
        entries.push({ sentence: s, sourceRef: seg.label });
      }
    }
  }
  return entries;
}

interface PrivacyCategorySpec {
  id: string;
  category: PrivacyCategoryResult['category'];
  strongRegex: RegExp;
  ambiguousRegex: RegExp;
}

const PRIVACY_SPECS: PrivacyCategorySpec[] = [
  {
    id: 'location',
    category: 'Location information',
    strongRegex: /\b(gps|precise location|geolocation|location data|location information|background location|geographical location|approximate location)\b/i,
    ambiguousRegex: /\b(region|time zone|ip address|where you are|local area)\b/i,
  },
  {
    id: 'email',
    category: 'Email addresses',
    strongRegex: /\b(email address(?:es)?|e-mail address(?:es)?|electronic mail|email communication|your email)\b/i,
    ambiguousRegex: /\b(notifications?|messages? sent to you|newsletter|account communications?)\b/i,
  },
  {
    id: 'contact',
    category: 'Contact information',
    strongRegex: /\b(phone number(?:s)?|mobile number|telephone|mailing address|postal address|billing address|address book|contacts? list|emergency contact|contact details|contact information)\b/i,
    ambiguousRegex: /\b(social graph|friends|invite others|reach you)\b/i,
  },
  {
    id: 'device',
    category: 'Device information',
    strongRegex: /\b(device id|device identifier|device information|hardware model|operating system|browser type|device metadata|advertising id|cookies?|unique identifier|ip address|mac address|mobile network)\b/i,
    ambiguousRegex: /\b(technical information|system logs?|diagnostics?|crash reports?)\b/i,
  },
  {
    id: 'personal_id',
    category: 'Personal identification information',
    strongRegex: /\b(full name|legal name|government[- ]issued id|passport|driver'?s license|national id|social security|tax id|date of birth|birth date|biometric|photograph|selfie|identity verification|personal identification|personally identifiable)\b/i,
    ambiguousRegex: /\b(profile information|account details|personal data|personal information)\b/i,
  },
  {
    id: 'usage',
    category: 'Usage information',
    strongRegex: /\b(usage data|usage information|browsing history|clickstream|search history|activity log|interaction data|pages visited|time spent|app usage|feature usage|analytics data|behavioral)\b/i,
    ambiguousRegex: /\b(improve the service|performance monitoring|how you use|service improvement)\b/i,
  },
  {
    id: 'financial',
    category: 'Financial information',
    strongRegex: /\b(credit card|debit card|bank account|payment card|card number|cvv|routing number|payment information|billing information|transaction history|financial information|purchase history|payment method)\b/i,
    ambiguousRegex: /\b(checkout|invoice|billing records?|subscription status)\b/i,
  },
  {
    id: 'third_party',
    category: 'Third-party data sharing',
    strongRegex: /\b(third[- ]part(?:y|ies)|share (?:your |personal )?(?:data|information)|disclose.*to|service providers?|advertising partners?|data brokers?|affiliates?|analytics providers?|marketing partners?|sell (?:your )?(?:data|information)|external partners?)\b/i,
    ambiguousRegex: /\b(trusted partners?|business transfers?|corporate transactions?|other companies|subsidiaries)\b/i,
  },
];

const PURPOSE_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: 'Service delivery and account management', regex: /\b(provide the service|account management|create your account|fulfill|deliver|operate the platform)\b/i },
  { label: 'Billing and payment processing', regex: /\b(process payments?|billing|collect fees|invoices?|subscription payments?)\b/i },
  { label: 'Analytics and product improvement', regex: /\b(analytics|improve|enhance|optimize|research|develop new features)\b/i },
  { label: 'Marketing and personalized advertising', regex: /\b(marketing|promotional|targeted ads?|personalized advertising|tailored content|advertising)\b/i },
  { label: 'Legal compliance and security', regex: /\b(legal obligations?|comply with law|fraud prevention|security|protect our rights|enforce our terms)\b/i },
  { label: 'Customer support and communications', regex: /\b(customer support|respond to inquiries|send updates|notifications?|service announcements?)\b/i },
];

const THIRD_PARTY_PATTERNS: RegExp[] = [
  /\b(payment processors?|cloud hosting providers?|analytics providers?|advertising networks?|advertising partners?|marketing partners?|data brokers?|affiliated companies|affiliates?|sub-?processors?|customer support platforms?|credit bureaus?|identity verification providers?)\b/gi,
];

export function detectPrivacyMap(segments: PageSegment[]): PrivacyMapReport {
  const sentences = splitSentences(segments);
  const fullCombined = segments.map((s) => s.text).join('\n');

  const identifiedPurposes: string[] = [];
  for (const pp of PURPOSE_PATTERNS) {
    if (pp.regex.test(fullCombined)) {
      identifiedPurposes.push(pp.label);
    }
  }

  const thirdPartySet = new Set<string>();
  for (const regex of THIRD_PARTY_PATTERNS) {
    const matches = fullCombined.match(regex);
    if (matches) {
      for (const m of matches) {
        const cleaned = m.toLowerCase().trim();
        thirdPartySet.add(cleaned.charAt(0).toUpperCase() + cleaned.slice(1));
      }
    }
  }
  const identifiedThirdParties = Array.from(thirdPartySet);

  const categories: PrivacyCategoryResult[] = PRIVACY_SPECS.map((spec) => {
    const strongEvidence: Array<{ clause: string; sourceRef: string }> = [];
    const ambiguousEvidence: Array<{ clause: string; sourceRef: string }> = [];

    for (const entry of sentences) {
      if (spec.strongRegex.test(entry.sentence)) {
        if (strongEvidence.length < 3 && !strongEvidence.some((e) => e.clause === entry.sentence)) {
          strongEvidence.push({ clause: entry.sentence, sourceRef: entry.sourceRef });
        }
      } else if (spec.ambiguousRegex.test(entry.sentence)) {
        if (ambiguousEvidence.length < 2 && !ambiguousEvidence.some((e) => e.clause === entry.sentence)) {
          ambiguousEvidence.push({ clause: entry.sentence, sourceRef: entry.sourceRef });
        }
      }
    }

    let status: PrivacyStatus = 'not_found';
    let summary = 'Not found in the supplied text.';
    let evidence: Array<{ clause: string; sourceRef: string }> = [];
    const purposes: string[] = [];
    const thirdParties: string[] = [];

    if (strongEvidence.length > 0) {
      status = 'mentioned';
      evidence = strongEvidence;
      summary = `Explicitly referenced in ${strongEvidence.length} supplied clause${strongEvidence.length > 1 ? 's' : ''}.`;
      const joined = strongEvidence.map((e) => e.clause).join(' ');
      for (const pp of PURPOSE_PATTERNS) {
        if (pp.regex.test(joined)) purposes.push(pp.label);
      }
      if (spec.id === 'third_party') {
        for (const tp of identifiedThirdParties) {
          thirdParties.push(tp);
        }
      }
    } else if (ambiguousEvidence.length > 0) {
      status = 'ambiguous';
      evidence = ambiguousEvidence;
      summary =
        'Broad or indirect wording was found, so it is unclear whether this specific data category is collected.';
    }

    return {
      id: spec.id,
      category: spec.category,
      status,
      summary,
      purposes,
      thirdParties,
      evidence,
    };
  });

  const mentionedCount = categories.filter((c) => c.status === 'mentioned').length;
  const ambiguousCount = categories.filter((c) => c.status === 'ambiguous').length;
  const notFoundCount = categories.filter((c) => c.status === 'not_found').length;

  return {
    categories,
    mentionedCount,
    ambiguousCount,
    notFoundCount,
    identifiedThirdParties,
    identifiedPurposes,
  };
}
