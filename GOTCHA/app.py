"""GOTCHA — AI-Powered Digital Decision Awareness Assistant (Flask Backend).

Tagline: "Don't Just Click. Understand Before You Agree."
Informational awareness tool only — not legal or financial advice.
"""

from __future__ import annotations

import json
import os
import re
import time
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request, session
from google import genai
from google.genai import types

from analyzer import (
    PdfExtractionError,
    detect_hidden_costs,
    detect_privacy_map,
    extract_pdf_text,
    segment_plain_text,
    verify_quote_in_document,
)

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
SAMPLE_DIR = BASE_DIR / "sample_documents"

MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024  # 10 MB
MAX_TEXT_LENGTH = 150_000
MAX_AI_INPUT_CHARS = 65_000
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-helium").strip() or "gemini-helium"

DISCLAIMER = (
    "GOTCHA is an informational awareness assistant, not a lawyer or financial adviser. "
    "Always verify original clauses and consult a qualified professional for legal or financial decisions."
)

# Ephemeral in-memory cache keyed by random UUID so uploaded documents are not written to disk.
_DOC_CACHE: Dict[str, Dict[str, Any]] = {}
_MAX_CACHED_DOCS = 25

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = MAX_FILE_SIZE_BYTES * 2
app.secret_key = os.getenv("SECRET_KEY") or os.urandom(32).hex()


def _store_report_in_memory(report_id: str, payload: Dict[str, Any]) -> None:
    if len(_DOC_CACHE) >= _MAX_CACHED_DOCS:
        oldest_key = next(iter(_DOC_CACHE))
        _DOC_CACHE.pop(oldest_key, None)
    _DOC_CACHE[report_id] = payload


def _get_gemini_client() -> genai.Client:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "your_gemini_api_key_here":
        raise RuntimeError(
            "GEMINI_API_KEY is not configured. Copy .env.example to .env and add your Gemini API key."
        )
    return genai.Client(api_key=api_key)


def _call_gemini_json(system_instruction: str, prompt: str, retries: int = 2) -> Dict[str, Any]:
    """Call Gemini with structured JSON output and exponential backoff retry."""
    client = _get_gemini_client()
    last_error: Optional[Exception] = None

    for attempt in range(retries + 1):
        try:
            response = client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    response_mime_type="application/json",
                ),
            )
            raw_text = (getattr(response, "text", None) or "").strip()
            if not raw_text:
                raise RuntimeError("Received an empty response from the Gemini API.")
            cleaned = re.sub(r"^```json\s*|\s*```$", "", raw_text, flags=re.I).strip()
            return json.loads(cleaned)
        except json.JSONDecodeError as exc:
            last_error = RuntimeError("Could not parse structured JSON returned by Gemini API.")
            if attempt == retries:
                raise last_error from exc
        except Exception as exc:
            last_error = exc
            msg = str(exc).lower()
            retryable = any(tok in msg for tok in ("429", "500", "503", "timeout", "unavailable"))
            if not retryable or attempt == retries:
                break
            time.sleep(0.6 * (2**attempt))

    raise last_error or RuntimeError("Unable to reach Gemini API right now.")


def _load_samples() -> List[Dict[str, str]]:
    samples: List[Dict[str, str]] = []
    if not SAMPLE_DIR.exists():
        return samples
    for path in sorted(SAMPLE_DIR.glob("*.txt")):
        if path.name == "comparison_plans_pair.txt":
            continue
        title = path.stem.replace("_", " ").title() + " (Fictional Sample)"
        samples.append(
            {
                "id": path.stem,
                "title": title,
                "filename": path.name,
                "text": path.read_text(encoding="utf-8").strip(),
            }
        )
    return samples


def _load_comparison_sample() -> Dict[str, str]:
    pair_path = SAMPLE_DIR / "comparison_plans_pair.txt"
    if not pair_path.exists():
        return {"title_a": "", "text_a": "", "title_b": "", "text_b": ""}
    raw = pair_path.read_text(encoding="utf-8")
    parts = raw.split("=== AGREEMENT B ===")
    part_a = parts[0].replace("=== AGREEMENT A ===", "").strip()
    part_b = parts[1].strip() if len(parts) > 1 else ""
    return {
        "title_a": "StreamFlex Monthly (Fictional)",
        "text_a": part_a,
        "title_b": "CineVault Annual Plus (Fictional)",
        "text_b": part_b,
    }


def _analyze_document_ai(
    title: str,
    segments: List[Dict[str, object]],
    full_text: str,
) -> Tuple[Dict[str, Any], bool]:
    truncated = len(full_text) > MAX_AI_INPUT_CHARS
    doc_for_prompt = full_text[:MAX_AI_INPUT_CHARS]
    if truncated:
        doc_for_prompt += "\n\n[Note: Document was truncated beyond this point for AI analysis.]"

    system_instruction = (
        "You are GOTCHA, an evidence-based Digital Decision Awareness Assistant.\n"
        "Strict rules:\n"
        "1. You are NOT a lawyer or financial adviser. Never present legal advice.\n"
        "2. Do not label an agreement simply 'safe' or 'unsafe'.\n"
        "3. Base every finding strictly on the supplied text. Never invent fees, clauses, or policies.\n"
        "4. Copy EVERY original_clause verbatim from the supplied text so it can be matched programmatically.\n"
        "5. If a topic is missing, write 'Not found in the supplied text.'\n"
        "6. Point out ambiguous or open-ended wording explicitly.\n"
        "7. Use careful phrasing ('may', 'could', 'according to the supplied clause') for consequences.\n"
        "8. Keep exceptions and conditions intact.\n"
        "9. Output strictly valid JSON matching the requested keys."
    )

    prompt = f"""Analyze the following agreement titled "{title}".

SUPPLIED DOCUMENT:
{doc_for_prompt}

Return a JSON object with these exact keys:
{{
  "overall_summary": "2-4 plain-English sentences summarizing the agreement and main takeaways.",
  "structured_summary": [
    {{"id": "purpose", "label": "Main purpose of the agreement", "summary": "...", "found_in_text": true, "source_ref": "Page 1"}},
    {{"id": "info_collected", "label": "Information collected", "summary": "...", "found_in_text": true, "source_ref": "..."}},
    {{"id": "data_sharing", "label": "Data-sharing conditions", "summary": "...", "found_in_text": true, "source_ref": "..."}},
    {{"id": "renewal", "label": "Subscription and renewal terms", "summary": "...", "found_in_text": true, "source_ref": "..."}},
    {{"id": "payment", "label": "Payment conditions", "summary": "...", "found_in_text": true, "source_ref": "..."}},
    {{"id": "cancellation", "label": "Cancellation rules", "summary": "...", "found_in_text": true, "source_ref": "..."}},
    {{"id": "refund", "label": "Refund policies", "summary": "...", "found_in_text": true, "source_ref": "..."}},
    {{"id": "restrictions", "label": "Restrictions", "summary": "...", "found_in_text": true, "source_ref": "..."}},
    {{"id": "exceptions", "label": "Exceptions", "summary": "...", "found_in_text": true, "source_ref": "..."}},
    {{"id": "important_conditions", "label": "Important conditions", "summary": "...", "found_in_text": true, "source_ref": "..."}}
  ],
  "important_conditions": [
    {{"title": "...", "detail": "...", "source_ref": "..."}}
  ],
  "evidence_highlights": [
    {{
      "category": "Automatic Renewal | Financial & Billing | Cancellation & Refunds | Privacy & Data Sharing | Rights & Liability | Restrictions & Exceptions | Ambiguous Wording",
      "title": "Short plain title",
      "original_clause": "EXACT verbatim sentence from the document",
      "explanation": "Simple explanation of what it means",
      "why_it_matters": "Why a reader may want to pay attention",
      "what_to_check": "Concrete item to verify before agreeing",
      "source_page_or_section": "Page 1 or Section 1",
      "confidence_or_uncertainty": "Note if wording is clear or ambiguous",
      "attention_level": "high | medium | info"
    }}
  ],
  "possible_consequences": [
    {{
      "scenario": "Short headline",
      "likelihood_note": "Careful explanation using may/could/according to the supplied clause",
      "original_clause": "EXACT verbatim sentence from the document",
      "source_ref": "Page 1 or Section 1"
    }}
  ],
  "questions_to_ask": [
    {{
      "question": "Practical question to ask before agreeing",
      "context_clause": "Relevant clause snippet",
      "why_ask": "Why this matters",
      "category": "Category name",
      "source_ref": "Page 1 or Section 1"
    }}
  ],
  "suggested_questions": [
    "5 short questions for Ask GOTCHA"
  ]
}}"""

    raw = _call_gemini_json(system_instruction, prompt)

    verified_highlights = []
    for idx, item in enumerate(raw.get("evidence_highlights", []), start=1):
        quote = str(item.get("original_clause", ""))
        match = verify_quote_in_document(quote, segments, str(item.get("source_page_or_section", "Supplied Text")))
        verified_highlights.append(
            {
                "id": f"hl-{idx}",
                "category": item.get("category", "General Condition"),
                "title": item.get("title", "Key Clause"),
                "original_clause": quote,
                "explanation": item.get("explanation", ""),
                "why_it_matters": item.get("why_it_matters", ""),
                "what_to_check": item.get("what_to_check", ""),
                "source_page_or_section": match["source_ref"],
                "verified_in_document": bool(match["verified"]),
                "confidence_or_uncertainty": (
                    item.get("confidence_or_uncertainty", "Quote matched in the supplied text.")
                    if match["verified"]
                    else "Quote could not be matched verbatim to the supplied document — inspect the original file directly."
                ),
                "attention_level": item.get("attention_level", "medium"),
            }
        )

    verified_consequences = []
    for item in raw.get("possible_consequences", []):
        quote = str(item.get("original_clause", ""))
        match = verify_quote_in_document(quote, segments, str(item.get("source_ref", "Supplied Text")))
        verified_consequences.append(
            {
                "scenario": item.get("scenario", ""),
                "likelihood_note": item.get("likelihood_note", ""),
                "original_clause": quote,
                "source_ref": match["source_ref"],
                "verified_in_document": bool(match["verified"]),
            }
        )

    output = {
        "overall_summary": raw.get("overall_summary", "Not found in the supplied text."),
        "structured_summary": raw.get("structured_summary", []),
        "important_conditions": raw.get("important_conditions", []),
        "evidence_highlights": verified_highlights,
        "possible_consequences": verified_consequences,
        "questions_to_ask": raw.get("questions_to_ask", []),
        "suggested_questions": (raw.get("suggested_questions") or [])[:6],
    }
    return output, truncated


def _run_document_pipeline(
    title: str,
    source_type: str,
    segments: List[Dict[str, object]],
    full_text: str,
    page_count: int,
    word_count: int,
) -> Dict[str, Any]:
    cost_report = detect_hidden_costs(segments)
    privacy_report = detect_privacy_map(segments)
    ai_output, truncated = _analyze_document_ai(title, segments, full_text)

    report_id = str(uuid.uuid4())
    result: Dict[str, Any] = {
        "mode": "document",
        "report_id": report_id,
        "document_title": title,
        "source_type": source_type,
        "page_count": page_count,
        "word_count": word_count,
        "char_count": len(full_text),
        "analyzed_at": datetime.now(timezone.utc).isoformat(),
        "disclaimer": DISCLAIMER,
        "cost_report": cost_report,
        "privacy_report": privacy_report,
        "document_truncated": truncated,
        "full_text": full_text[:MAX_TEXT_LENGTH],
        **ai_output,
    }
    _store_report_in_memory(report_id, result)
    session["last_report_id"] = report_id
    return result


@app.errorhandler(413)
def handle_large_upload(_err: Any):
    return jsonify({"error": "Uploaded file exceeds the 10 MB limit."}), 413


@app.route("/", methods=["GET"])
def index():
    return render_template(
        "index.html",
        samples=_load_samples(),
        comparison_sample=_load_comparison_sample(),
        error=None,
    )


@app.route("/results/<report_id>", methods=["GET"])
def view_results(report_id: str):
    report = _DOC_CACHE.get(report_id)
    if not report:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error="That analysis session has expired from memory. Please submit the document again.",
        ), 404
    return render_template("results.html", report=report)


@app.route("/analyze/pdf", methods=["POST"])
def analyze_pdf_route():
    uploaded = request.files.get("pdf_file")
    custom_title = (request.form.get("title") or "").strip()

    if not uploaded or not uploaded.filename:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error="Please select a PDF document to upload.",
        ), 400

    if not uploaded.filename.lower().endswith(".pdf"):
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error="Only PDF files (.pdf) are supported.",
        ), 400

    file_bytes = uploaded.read(MAX_FILE_SIZE_BYTES + 1)
    if len(file_bytes) > MAX_FILE_SIZE_BYTES:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error="The uploaded PDF exceeds the 10 MB limit. Please upload a smaller file or paste the text.",
        ), 400

    try:
        extracted = extract_pdf_text(file_bytes)
        title = custom_title or Path(uploaded.filename).stem
        result = _run_document_pipeline(
            title=title[:120],
            source_type="pdf",
            segments=extracted["pages"],  # type: ignore[arg-type]
            full_text=str(extracted["full_text"]),
            page_count=int(extracted["page_count"]),
            word_count=int(extracted["word_count"]),
        )
        return render_template("results.html", report=result)
    except PdfExtractionError as exc:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error=str(exc),
        ), 400
    except Exception as exc:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error=str(exc),
        ), 500


@app.route("/analyze/text", methods=["POST"])
def analyze_text_route():
    raw_text = (request.form.get("document_text") or "").strip()
    title = (request.form.get("title") or "").strip() or "Pasted Agreement Text"

    if len(raw_text) < 30:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error="Please paste at least 30 characters of agreement, policy, or contract wording.",
        ), 400

    if len(raw_text) > MAX_TEXT_LENGTH:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error=f"Text exceeds the maximum supported length of {MAX_TEXT_LENGTH:,} characters.",
        ), 400

    try:
        segments = segment_plain_text(raw_text)
        result = _run_document_pipeline(
            title=title[:120],
            source_type="text",
            segments=segments,
            full_text=raw_text,
            page_count=len(segments),
            word_count=len(raw_text.split()),
        )
        return render_template("results.html", report=result)
    except Exception as exc:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error=str(exc),
        ), 500


@app.route("/analyze/permissions", methods=["POST"])
def analyze_permissions_route():
    user_input = (request.form.get("permission_text") or "").strip()
    decision_type = (request.form.get("decision_type") or "App Permission").strip()[:60]
    title = (request.form.get("title") or "").strip()[:120] or decision_type

    if len(user_input) < 10:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error="Please enter the permission description, offer popup, or policy text.",
        ), 400

    system_instruction = (
        "You are GOTCHA's Digital Decision Awareness Assistant. "
        "Explain what the supplied wording generally permits, why services commonly request it, "
        "possible consequences, what to check before agreeing, and missing/ambiguous details. "
        "NEVER claim to inspect actual device permissions or hidden app behavior. "
        "Use careful language ('may', 'could', 'generally permits'). Return valid JSON only."
    )

    prompt = f"""Decision type: {decision_type}
Title: {title}
Supplied wording:
{user_input}

Return JSON:
{{
  "plain_meaning": "...",
  "generally_permits": ["..."],
  "common_reasons": ["..."],
  "possible_consequences": ["..."],
  "what_to_check": ["..."],
  "ambiguous_or_missing": ["..."],
  "questions_to_ask": ["..."]
}}"""

    try:
        parsed = _call_gemini_json(system_instruction, prompt)
        report_id = str(uuid.uuid4())
        report = {
            "mode": "permission",
            "report_id": report_id,
            "title": title,
            "decision_type": decision_type,
            "user_input": user_input,
            "disclaimer": (
                "Based solely on the text you supplied. GOTCHA does not inspect your device, "
                "operating system permissions, or live app behavior."
            ),
            **parsed,
        }
        _store_report_in_memory(report_id, report)
        return render_template("results.html", report=report)
    except Exception as exc:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error=str(exc),
        ), 500


@app.route("/compare", methods=["POST"])
def compare_route():
    title_a = (request.form.get("title_a") or "").strip()[:100] or "Agreement A"
    title_b = (request.form.get("title_b") or "").strip()[:100] or "Agreement B"
    text_a = (request.form.get("text_a") or "").strip()
    text_b = (request.form.get("text_b") or "").strip()

    file_a = request.files.get("file_a")
    file_b = request.files.get("file_b")

    try:
        if file_a and file_a.filename:
            extracted_a = extract_pdf_text(file_a.read(MAX_FILE_SIZE_BYTES + 1))
            text_a = str(extracted_a["full_text"])
            pages_a = extracted_a["pages"]
            if title_a == "Agreement A":
                title_a = Path(file_a.filename).stem
        else:
            pages_a = segment_plain_text(text_a)

        if file_b and file_b.filename:
            extracted_b = extract_pdf_text(file_b.read(MAX_FILE_SIZE_BYTES + 1))
            text_b = str(extracted_b["full_text"])
            pages_b = extracted_b["pages"]
            if title_b == "Agreement B":
                title_b = Path(file_b.filename).stem
        else:
            pages_b = segment_plain_text(text_b)

        if len(text_a) < 25 or len(text_b) < 25:
            return render_template(
                "index.html",
                samples=_load_samples(),
                comparison_sample=_load_comparison_sample(),
                error="Please provide valid text or a readable PDF for both Agreement A and Agreement B.",
            ), 400

        cost_a = detect_hidden_costs(pages_a)  # type: ignore[arg-type]
        cost_b = detect_hidden_costs(pages_b)  # type: ignore[arg-type]
        privacy_a = detect_privacy_map(pages_a)  # type: ignore[arg-type]
        privacy_b = detect_privacy_map(pages_b)  # type: ignore[arg-type]

        system_instruction = (
            "You are GOTCHA's Risk Comparison Assistant. Compare two agreements objectively across "
            "all 8 dimensions: Subscription prices, Automatic renewal, Cancellation conditions, "
            "Refund restrictions, Additional fees, Data collection, Third-party sharing, and "
            "Important contractual conditions. Never blindly declare one agreement safer when "
            "information is incomplete. Quote short exact clauses or write 'Not found in the supplied text.' "
            "Return valid JSON only."
        )
        prompt = f"""AGREEMENT A — {title_a}:
{text_a[:28000]}

AGREEMENT B — {title_b}:
{text_b[:28000]}

Return JSON:
{{
  "overall_observation": "...",
  "completeness_note": "...",
  "dimensions": [
    {{
      "dimension": "Subscription prices",
      "agreement_a": "...",
      "agreement_a_clause": "...",
      "agreement_b": "...",
      "agreement_b_clause": "...",
      "difference_note": "...",
      "status": "difference | similar | incomplete"
    }}
  ],
  "key_tradeoffs": ["..."],
  "questions_before_choosing": ["..."]
}}"""
        parsed = _call_gemini_json(system_instruction, prompt)
        report_id = str(uuid.uuid4())
        report = {
            "mode": "comparison",
            "report_id": report_id,
            "title_a": title_a,
            "title_b": title_b,
            "cost_a": cost_a,
            "cost_b": cost_b,
            "privacy_a": privacy_a,
            "privacy_b": privacy_b,
            "disclaimer": DISCLAIMER,
            **parsed,
        }
        _store_report_in_memory(report_id, report)
        return render_template("results.html", report=report)
    except Exception as exc:
        return render_template(
            "index.html",
            samples=_load_samples(),
            comparison_sample=_load_comparison_sample(),
            error=str(exc),
        ), 500


@app.route("/api/ask", methods=["POST"])
def ask_gotcha():
    payload = request.get_json(silent=True) or {}
    question = str(payload.get("question", "")).strip()
    report_id = str(payload.get("report_id", "")).strip()

    if len(question) < 3:
        return jsonify({"error": "Please enter a question about the document."}), 400

    cached = _DOC_CACHE.get(report_id)
    if not cached or not cached.get("full_text"):
        return jsonify(
            {"error": "Document context was not found in memory. Please re-analyze the document."}
        ), 404

    full_text = str(cached["full_text"])
    segments = segment_plain_text(full_text)

    system_instruction = (
        "You are Ask GOTCHA, an evidence-grounded Q&A assistant. Answer ONLY from the supplied "
        "document text. If the answer cannot be found, set found_in_document to false and answer EXACTLY: "
        "\"I couldn't find sufficient information about this in the supplied document.\" "
        "Copy every supporting quote verbatim. Return valid JSON only."
    )
    prompt = f"""SUPPLIED DOCUMENT:
{full_text[:MAX_AI_INPUT_CHARS]}

USER QUESTION:
{question}

Return JSON:
{{
  "answer": "...",
  "found_in_document": true,
  "supporting_quotes": [{{"quote": "...", "source_ref": "..."}}],
  "uncertainty_note": "..."
}}"""

    try:
        parsed = _call_gemini_json(system_instruction, prompt)
        found = bool(parsed.get("found_in_document"))
        verified_quotes = []
        if found:
            for sq in parsed.get("supporting_quotes", []):
                q_text = str(sq.get("quote", ""))
                match = verify_quote_in_document(q_text, segments, str(sq.get("source_ref", "Supplied Text")))
                verified_quotes.append(
                    {
                        "quote": q_text,
                        "source_ref": match["source_ref"],
                        "verified_in_document": bool(match["verified"]),
                    }
                )
        return jsonify(
            {
                "question": question,
                "found_in_document": found,
                "answer": (
                    parsed.get("answer", "")
                    if found
                    else "I couldn't find sufficient information about this in the supplied document."
                ),
                "supporting_quotes": verified_quotes,
                "uncertainty_note": parsed.get("uncertainty_note", ""),
            }
        )
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "0") == "1"
    app.run(host="0.0.0.0", port=port, debug=debug)
