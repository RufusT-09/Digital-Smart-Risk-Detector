"""Deterministic 8-category Personal Data Awareness Map detector for GOTCHA."""

from __future__ import annotations

import re
from typing import Dict, List, Tuple

PRIVACY_SPECS: List[Tuple[str, str, re.Pattern[str], re.Pattern[str]]] = [
    (
        "location",
        "Location information",
        re.compile(
            r"\b(gps|precise location|geolocation|location data|location information|"
            r"background location|geographical location|approximate location)\b",
            re.I,
        ),
        re.compile(r"\b(region|time zone|ip address|where you are|local area)\b", re.I),
    ),
    (
        "email",
        "Email addresses",
        re.compile(r"\b(email address(?:es)?|e-mail address(?:es)?|electronic mail|email communication|your email)\b", re.I),
        re.compile(r"\b(notifications?|messages? sent to you|newsletter|account communications?)\b", re.I),
    ),
    (
        "contact",
        "Contact information",
        re.compile(
            r"\b(phone number(?:s)?|mobile number|telephone|mailing address|postal address|"
            r"billing address|address book|contacts? list|emergency contact|contact details|contact information)\b",
            re.I,
        ),
        re.compile(r"\b(social graph|friends|invite others|reach you)\b", re.I),
    ),
    (
        "device",
        "Device information",
        re.compile(
            r"\b(device id|device identifier|device information|hardware model|operating system|"
            r"browser type|device metadata|advertising id|cookies?|unique identifier|ip address|mac address|mobile network)\b",
            re.I,
        ),
        re.compile(r"\b(technical information|system logs?|diagnostics?|crash reports?)\b", re.I),
    ),
    (
        "personal_id",
        "Personal identification information",
        re.compile(
            r"\b(full name|legal name|government[- ]issued id|passport|driver'?s license|"
            r"national id|social security|tax id|date of birth|birth date|biometric|photograph|selfie|"
            r"identity verification|personal identification|personally identifiable)\b",
            re.I,
        ),
        re.compile(r"\b(profile information|account details|personal data|personal information)\b", re.I),
    ),
    (
        "usage",
        "Usage information",
        re.compile(
            r"\b(usage data|usage information|browsing history|clickstream|search history|"
            r"activity log|interaction data|pages visited|time spent|app usage|feature usage|analytics data|behavioral)\b",
            re.I,
        ),
        re.compile(r"\b(improve the service|performance monitoring|how you use|service improvement)\b", re.I),
    ),
    (
        "financial",
        "Financial information",
        re.compile(
            r"\b(credit card|debit card|bank account|payment card|card number|cvv|routing number|"
            r"payment information|billing information|transaction history|financial information|purchase history|payment method)\b",
            re.I,
        ),
        re.compile(r"\b(checkout|invoice|billing records?|subscription status)\b", re.I),
    ),
    (
        "third_party",
        "Third-party data sharing",
        re.compile(
            r"\b(third[- ]part(?:y|ies)|share (?:your |personal )?(?:data|information)|disclose.*to|"
            r"service providers?|advertising partners?|data brokers?|affiliates?|analytics providers?|"
            r"marketing partners?|sell (?:your )?(?:data|information)|external partners?)\b",
            re.I,
        ),
        re.compile(r"\b(trusted partners?|business transfers?|corporate transactions?|other companies|subsidiaries)\b", re.I),
    ),
]

PURPOSE_PATTERNS: List[Tuple[str, re.Pattern[str]]] = [
    ("Service delivery and account management", re.compile(r"\b(provide the service|account management|create your account|fulfill|deliver|operate the platform)\b", re.I)),
    ("Billing and payment processing", re.compile(r"\b(process payments?|billing|collect fees|invoices?|subscription payments?)\b", re.I)),
    ("Analytics and product improvement", re.compile(r"\b(analytics|improve|enhance|optimize|research|develop new features)\b", re.I)),
    ("Marketing and personalized advertising", re.compile(r"\b(marketing|promotional|targeted ads?|personalized advertising|tailored content|advertising)\b", re.I)),
    ("Legal compliance and security", re.compile(r"\b(legal obligations?|comply with law|fraud prevention|security|protect our rights|enforce our terms)\b", re.I)),
    ("Customer support and communications", re.compile(r"\b(customer support|respond to inquiries|send updates|notifications?|service announcements?)\b", re.I)),
]

THIRD_PARTY_PATTERN = re.compile(
    r"\b(payment processors?|cloud hosting providers?|analytics providers?|advertising networks?|"
    r"advertising partners?|marketing partners?|data brokers?|affiliated companies|affiliates?|"
    r"sub-?processors?|customer support platforms?|credit bureaus?|identity verification providers?)\b",
    re.I,
)


def _split_sentences(segments: List[Dict[str, object]]) -> List[Dict[str, str]]:
    entries: List[Dict[str, str]] = []
    for seg in segments:
        raw_text = re.sub(r"\n+", " ", str(seg.get("text", "")))
        raw_text = re.sub(r"\s{2,}", " ", raw_text).strip()
        label = str(seg.get("label", "Supplied Text"))
        parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"'(])", raw_text)
        for part in parts:
            sentence = part.strip()
            if len(sentence) >= 12:
                entries.append({"sentence": sentence, "source_ref": label})
    return entries


def detect_privacy_map(segments: List[Dict[str, object]]) -> Dict[str, object]:
    """Analyze supplied text across 8 privacy categories with clear evidence attribution."""
    sentences = _split_sentences(segments)
    combined = "\n".join(str(seg.get("text", "")) for seg in segments)

    identified_purposes = [
        label for label, pattern in PURPOSE_PATTERNS if pattern.search(combined)
    ]

    third_party_set = set()
    for match in THIRD_PARTY_PATTERN.findall(combined):
        cleaned = match.strip().lower()
        third_party_set.add(cleaned[0].upper() + cleaned[1:])
    identified_third_parties = sorted(third_party_set)

    categories: List[Dict[str, object]] = []
    for spec_id, category_name, strong_re, ambiguous_re in PRIVACY_SPECS:
        strong_evidence: List[Dict[str, str]] = []
        ambiguous_evidence: List[Dict[str, str]] = []

        for entry in sentences:
            sentence = entry["sentence"]
            source_ref = entry["source_ref"]
            if strong_re.search(sentence):
                if len(strong_evidence) < 3 and not any(e["clause"] == sentence for e in strong_evidence):
                    strong_evidence.append({"clause": sentence, "source_ref": source_ref})
            elif ambiguous_re.search(sentence):
                if len(ambiguous_evidence) < 2 and not any(e["clause"] == sentence for e in ambiguous_evidence):
                    ambiguous_evidence.append({"clause": sentence, "source_ref": source_ref})

        if strong_evidence:
            status = "mentioned"
            evidence = strong_evidence
            plural = "s" if len(strong_evidence) > 1 else ""
            summary = f"Explicitly referenced in {len(strong_evidence)} supplied clause{plural}."
            joined = " ".join(e["clause"] for e in strong_evidence)
            purposes = [label for label, pattern in PURPOSE_PATTERNS if pattern.search(joined)]
            third_parties = identified_third_parties if spec_id == "third_party" else []
        elif ambiguous_evidence:
            status = "ambiguous"
            evidence = ambiguous_evidence
            summary = (
                "Broad or indirect wording was found, so it is unclear whether this specific "
                "data category is collected."
            )
            purposes = []
            third_parties = []
        else:
            status = "not_found"
            evidence = []
            summary = "Not found in the supplied text."
            purposes = []
            third_parties = []

        categories.append(
            {
                "id": spec_id,
                "category": category_name,
                "status": status,
                "summary": summary,
                "purposes": purposes,
                "third_parties": third_parties,
                "evidence": evidence,
            }
        )

    return {
        "categories": categories,
        "mentioned_count": sum(1 for c in categories if c["status"] == "mentioned"),
        "ambiguous_count": sum(1 for c in categories if c["status"] == "ambiguous"),
        "not_found_count": sum(1 for c in categories if c["status"] == "not_found"),
        "identified_third_parties": identified_third_parties,
        "identified_purposes": identified_purposes,
    }
