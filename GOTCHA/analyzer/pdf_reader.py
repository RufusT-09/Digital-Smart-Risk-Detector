"""PDF text extraction and plain-text segmentation utilities using pypdf."""

from __future__ import annotations

import io
import re
from typing import Dict, List

from pypdf import PdfReader
from pypdf.errors import PdfReadError


class PdfExtractionError(ValueError):
    """Raised when a PDF is empty, invalid, encrypted, or contains no readable text."""


def has_pdf_magic_bytes(data: bytes) -> bool:
    """Verify the PDF file signature (%PDF-) to reject renamed non-PDF files."""
    return bool(data) and len(data) >= 5 and data[:5] == b"%PDF-"


def _clean_text(raw: str) -> str:
    """Normalize whitespace and broken hyphenations while preserving paragraphs."""
    text = raw.replace("\u00a0", " ")
    text = re.sub(r"[\t\r]+", " ", text)
    text = re.sub(r" {2,}", " ", text)
    text = re.sub(r"(\w)-\s+(\w)", r"\1\2", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def extract_pdf_text(file_bytes: bytes) -> Dict[str, object]:
    """Extract text page-by-page from a PDF byte buffer without writing to disk.

    Returns a dictionary with:
      - pages: list of {page_number, label, text}
      - full_text: combined text marked with [Page N] headers
      - page_count: total pages in PDF
      - word_count: extracted word count
      - char_count: extracted character count
    """
    if not file_bytes:
        raise PdfExtractionError("The uploaded PDF file is empty.")

    if not has_pdf_magic_bytes(file_bytes):
        raise PdfExtractionError("Invalid PDF format. Please upload a valid .pdf document.")

    try:
        reader = PdfReader(io.BytesIO(file_bytes))
    except (PdfReadError, Exception) as exc:
        raise PdfExtractionError(
            "Unable to read this PDF document. The file may be corrupted or unsupported."
        ) from exc

    if getattr(reader, "is_encrypted", False):
        raise PdfExtractionError(
            "This PDF appears to be password-protected. Please upload an unlocked PDF or paste the text directly."
        )

    page_count = len(reader.pages)
    if page_count == 0:
        raise PdfExtractionError("This PDF contains no pages.")

    pages: List[Dict[str, object]] = []
    full_parts: List[str] = []

    for index, page in enumerate(reader.pages, start=1):
        try:
            raw_page_text = page.extract_text() or ""
        except Exception:
            raw_page_text = ""

        cleaned = _clean_text(raw_page_text)
        pages.append(
            {
                "page_number": index,
                "label": f"Page {index}",
                "text": cleaned,
            }
        )
        if cleaned:
            full_parts.append(f"[Page {index}]\n{cleaned}")

    full_text = "\n\n".join(full_parts).strip()
    word_count = len(full_text.split()) if full_text else 0

    if word_count < 5:
        raise PdfExtractionError(
            "No readable text could be extracted from this PDF. It may be a scanned image PDF "
            "without embedded text. Please paste the text directly instead."
        )

    return {
        "pages": pages,
        "full_text": full_text,
        "page_count": page_count,
        "word_count": word_count,
        "char_count": len(full_text),
    }


def segment_plain_text(raw_text: str, max_section_chars: int = 2200) -> List[Dict[str, object]]:
    """Split pasted text into labeled sections while preserving exact wording."""
    cleaned = re.sub(r"\r\n", "\n", raw_text or "")
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned).strip()
    if not cleaned:
        return []

    blocks = [block.strip() for block in cleaned.split("\n\n") if block.strip()]
    segments: List[Dict[str, object]] = []
    buffer = ""
    section_index = 1

    for block in blocks:
        if buffer and len(buffer) + len(block) > max_section_chars:
            segments.append(
                {
                    "page_number": section_index,
                    "label": f"Section {section_index}",
                    "text": buffer.strip(),
                }
            )
            section_index += 1
            buffer = block
        else:
            buffer = f"{buffer}\n\n{block}" if buffer else block

    if buffer.strip():
        label = "Supplied Text" if not segments else f"Section {section_index}"
        segments.append(
            {
                "page_number": section_index,
                "label": label,
                "text": buffer.strip(),
            }
        )

    return segments
