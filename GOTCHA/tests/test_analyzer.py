"""Unit tests for GOTCHA Python analyzer modules."""

from __future__ import annotations

import pathlib
import sys
import unittest

# Ensure GOTCHA package root is importable whether run via pytest or unittest
ROOT_DIR = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from analyzer import (
    PdfExtractionError,
    detect_hidden_costs,
    detect_privacy_map,
    extract_pdf_text,
    has_pdf_magic_bytes,
    segment_plain_text,
    verify_quote_in_document,
)

SAMPLE_FILE = ROOT_DIR / "sample_documents" / "cloudstream_subscription_terms.txt"


class TestPdfReader(unittest.TestCase):
    def test_magic_bytes_validation(self) -> None:
        self.assertTrue(has_pdf_magic_bytes(b"%PDF-1.7\n"))
        self.assertFalse(has_pdf_magic_bytes(b"NOT_A_PDF"))
        self.assertFalse(has_pdf_magic_bytes(b""))

    def test_empty_and_invalid_pdf_raise(self) -> None:
        with self.assertRaises(PdfExtractionError):
            extract_pdf_text(b"")
        with self.assertRaises(PdfExtractionError):
            extract_pdf_text(b"plain text renamed as pdf")

    def test_segment_plain_text(self) -> None:
        segments = segment_plain_text("Paragraph one.\n\nParagraph two.")
        self.assertEqual(len(segments), 1)
        self.assertEqual(segments[0]["label"], "Supplied Text")


class TestCostDetector(unittest.TestCase):
    def test_detects_trial_renewal_and_fees(self) -> None:
        text = SAMPLE_FILE.read_text(encoding="utf-8")
        segments = segment_plain_text(text)
        report = detect_hidden_costs(segments)

        self.assertTrue(report["has_free_trial"])
        self.assertTrue(report["has_auto_renewal"])
        self.assertTrue(report["has_cancellation_fee"])
        self.assertTrue(report["has_late_fee"])
        self.assertTrue(report["has_processing_fee"])
        self.assertEqual(report["estimates"]["estimated_monthly_numeric"], 19.99)
        self.assertEqual(report["estimates"]["estimated_yearly_numeric"], 239.88)

    def test_missing_price_not_fabricated(self) -> None:
        segments = segment_plain_text(
            "Your subscription automatically renews every month unless cancelled. Administrative fees may apply."
        )
        report = detect_hidden_costs(segments)
        self.assertTrue(report["has_auto_renewal"])
        self.assertEqual(report["estimates"]["estimated_monthly_text"], "Amount not specified")


class TestPrivacyDetector(unittest.TestCase):
    def test_eight_categories_checked(self) -> None:
        text = SAMPLE_FILE.read_text(encoding="utf-8")
        segments = segment_plain_text(text)
        report = detect_privacy_map(segments)

        categories = report["categories"]
        self.assertEqual(len(categories), 8)
        by_id = {c["id"]: c for c in categories}
        self.assertEqual(by_id["location"]["status"], "mentioned")
        self.assertEqual(by_id["third_party"]["status"], "mentioned")

    def test_absent_privacy_terms_marked_not_found(self) -> None:
        segments = segment_plain_text("Thank you for installing this offline unit converter.")
        report = detect_privacy_map(segments)
        self.assertEqual(report["not_found_count"], 8)


class TestEvidenceVerifier(unittest.TestCase):
    def test_accepts_verbatim_and_rejects_fabricated_quote(self) -> None:
        text = SAMPLE_FILE.read_text(encoding="utf-8")
        segments = segment_plain_text(text)

        good = verify_quote_in_document(
            "Unless you cancel at least 48 hours before the free trial ends, your subscription will "
            "automatically renew into a paid monthly plan at $19.99 per month.",
            segments,
        )
        self.assertTrue(good["verified"])

        fake = verify_quote_in_document(
            "You owe a mandatory $999 inactivity fee every Tuesday and agree to share your DNA profile.",
            segments,
        )
        self.assertFalse(fake["verified"])


if __name__ == "__main__":
    unittest.main()
