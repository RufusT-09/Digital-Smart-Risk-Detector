"""GOTCHA analyzer package.

Provides deterministic PDF extraction, hidden cost detection,
personal data awareness mapping, and verbatim clause verification.
"""

from __future__ import annotations

import re
from typing import Dict, List

from .cost_detector import detect_hidden_costs
from .pdf_reader import (
    PdfExtractionError,
    extract_pdf_text,
    has_pdf_magic_bytes,
    segment_plain_text,
)
from .privacy_detector import detect_privacy_map


def _normalize_for_match(text: str) -> str:
    """Lowercase and normalize quotes, dashes, and whitespace for quote matching."""
    text = text.lower()
    text = text.replace("\u2018", "'").replace("\u2019", "'")
    text = text.replace("\u201c", '"').replace("\u201d", '"')
    text = text.replace("\u2013", "-").replace("\u2014", "-")
    text = re.sub(r"[^\w\s$€£₹¥%.,;:'\"-]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def verify_quote_in_document(
    quote: str,
    segments: List[Dict[str, object]],
    fallback_ref: str = "Supplied Document",
) -> Dict[str, object]:
    """Check whether a quoted clause genuinely appears in the supplied document."""
    cleaned = (quote or "").strip()
    if len(cleaned) < 8:
        return {"verified": False, "source_ref": fallback_ref}

    norm_quote = _normalize_for_match(cleaned)
    if len(norm_quote) < 8:
        return {"verified": False, "source_ref": fallback_ref}

    # 1. Exact normalized substring check per page/section
    for seg in segments:
        norm_seg = _normalize_for_match(str(seg.get("text", "")))
        if norm_quote in norm_seg:
            return {"verified": True, "source_ref": str(seg.get("label", fallback_ref))}

    # 2. Check across joined segments (clauses spanning page breaks)
    full_norm = _normalize_for_match(" ".join(str(seg.get("text", "")) for seg in segments))
    if norm_quote in full_norm:
        return {"verified": True, "source_ref": "Spanning sections"}

    # 3. 5-word shingle overlap check (72%+ threshold to reject fabricated quotes)
    words = [w for w in norm_quote.split(" ") if w]
    if len(words) >= 6:
        shingle_size = 5
        total = 0
        matched = 0
        ref_counts: Dict[str, int] = {}
        norm_segments = [
            (str(seg.get("label", fallback_ref)), _normalize_for_match(str(seg.get("text", ""))))
            for seg in segments
        ]

        for i in range(len(words) - shingle_size + 1):
            shingle = " ".join(words[i : i + shingle_size])
            total += 1
            for label, norm_seg in norm_segments:
                if shingle in norm_seg:
                    matched += 1
                    ref_counts[label] = ref_counts.get(label, 0) + 1
                    break

        if total > 0 and (matched / total) >= 0.72:
            best_ref = max(ref_counts, key=ref_counts.get) if ref_counts else fallback_ref
            return {"verified": True, "source_ref": best_ref}

    return {"verified": False, "source_ref": fallback_ref}


__all__ = [
    "PdfExtractionError",
    "detect_hidden_costs",
    "detect_privacy_map",
    "extract_pdf_text",
    "has_pdf_magic_bytes",
    "segment_plain_text",
    "verify_quote_in_document",
]
