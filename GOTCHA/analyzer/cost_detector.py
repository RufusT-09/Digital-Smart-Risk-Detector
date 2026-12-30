"""Deterministic, evidence-based Hidden Cost Detector for GOTCHA."""

from __future__ import annotations

import re
from typing import Dict, List, Optional, Tuple

CURRENCY_MAP: Dict[str, str] = {
    "$": "USD",
    "€": "EUR",
    "£": "GBP",
    "₹": "INR",
    "¥": "JPY",
    "USD": "USD",
    "EUR": "EUR",
    "GBP": "GBP",
    "INR": "INR",
    "AUD": "AUD",
    "CAD": "CAD",
    "SGD": "SGD",
}

SYMBOL_BY_CODE: Dict[str, str] = {
    "USD": "$",
    "EUR": "€",
    "GBP": "£",
    "INR": "₹",
    "JPY": "¥",
    "AUD": "A$",
    "CAD": "C$",
    "SGD": "S$",
}

COST_RULES: List[Tuple[str, str, re.Pattern[str], str]] = [
    (
        "free_trial",
        "Free trial period",
        re.compile(r"\b(free trial|trial period|days? free|introductory period|no charge for the first)\b", re.I),
        "Check the trial end date and whether billing starts automatically if you do not cancel in time.",
    ),
    (
        "auto_renewal",
        "Automatic renewal",
        re.compile(
            r"\b(auto-?renew(?:s|ed|al|ing)?|automatically renew(?:s|ed|al|ing)?|"
            r"renews automatically|recurring billing|automatically charge(?:d|s)?)\b",
            re.I,
        ),
        "Subscriptions with automatic renewal continue charging until you cancel.",
    ),
    (
        "cancellation_fee",
        "Cancellation or early termination charge",
        re.compile(
            r"\b(cancellation fee|early termination fee|termination charge|"
            r"penalty for cancel(?:l)?ing|exit fee|break fee)\b",
            re.I,
        ),
        "Ending the agreement before its minimum term may trigger an extra charge.",
    ),
    (
        "late_fee",
        "Late payment or overdue charge",
        re.compile(
            r"\b(late[- ]payment fee|late fee|overdue fee|interest (?:of|at)|grace period.*charge|past[- ]due)\b",
            re.I,
        ),
        "Missed or delayed payments may incur additional fees or interest.",
    ),
    (
        "processing_fee",
        "Processing, service, or administrative fee",
        re.compile(
            r"\b(processing fee|service fee|administrative fee|admin fee|convenience fee|"
            r"transaction fee|platform fee|foreign exchange fee|setup fee|activation fee)\b",
            re.I,
        ),
        "Separate fees may be added on top of the main subscription or booking rate.",
    ),
    (
        "deposit",
        "Security deposit or cleaning charge",
        re.compile(
            r"\b(security deposit|damage deposit|cleaning fee|booking deposit|authorization hold|refundable deposit)\b",
            re.I,
        ),
        "Review what conditions govern deductions or refunds from this deposit.",
    ),
    (
        "monthly_fee",
        "Monthly subscription or recurring fee",
        re.compile(r"\b(?:monthly|per month|/month|/mo|each month|every month)\b", re.I),
        "Recurring monthly charge identified in the supplied wording.",
    ),
    (
        "yearly_fee",
        "Annual subscription or yearly fee",
        re.compile(r"\b(?:annual(?:ly)?|yearly|per year|/year|/yr|each year|every year)\b", re.I),
        "Annual charge identified in the supplied wording.",
    ),
    (
        "weekly_fee",
        "Weekly charge",
        re.compile(r"\b(?:weekly|per week|/week|every week)\b", re.I),
        "Weekly charges total 52 billing cycles over a full year.",
    ),
    (
        "one_time_fee",
        "One-time or upfront payment",
        re.compile(
            r"\b(one-?time (?:fee|payment|charge)|upfront (?:fee|payment|cost)|"
            r"registration fee|initiation fee|enrollment fee)\b",
            re.I,
        ),
        "One-time upfront fee separate from recurring billing.",
    ),
]

AMOUNT_PATTERNS: List[Tuple[re.Pattern[str], bool]] = [
    (re.compile(r"([$€£₹¥])\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)"), False),
    (re.compile(r"\b(USD|EUR|GBP|INR|AUD|CAD|SGD)\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\b", re.I), False),
    (re.compile(r"(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\s?(USD|EUR|GBP|INR|AUD|CAD|SGD)\b", re.I), True),
]

PERCENT_PATTERN = re.compile(r"(\d+(?:\.\d+)?)\s?%")


def _format_currency(amount: float, currency_code: Optional[str]) -> str:
    code = currency_code or "USD"
    symbol = SYMBOL_BY_CODE.get(code, f"{code} ")
    if amount.is_integer():
        return f"{symbol}{int(amount):,}"
    return f"{symbol}{amount:,.2f}"


def _split_sentences(segments: List[Dict[str, object]]) -> List[Dict[str, str]]:
    entries: List[Dict[str, str]] = []
    for seg in segments:
        raw_text = re.sub(r"\n+", " ", str(seg.get("text", "")))
        raw_text = re.sub(r"\s{2,}", " ", raw_text).strip()
        label = str(seg.get("label", "Supplied Text"))
        parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"'(])", raw_text)
        for part in parts:
            sentence = part.strip()
            if len(sentence) >= 15:
                entries.append({"sentence": sentence, "source_ref": label})
    return entries


def _parse_first_amount(text: str) -> Optional[Dict[str, object]]:
    for pattern, number_first in AMOUNT_PATTERNS:
        match = pattern.search(text)
        if not match:
            continue
        if number_first:
            num_str, curr_key = match.group(1), match.group(2).upper()
        else:
            curr_key, num_str = match.group(1).upper(), match.group(2)
        try:
            value = float(num_str.replace(",", ""))
        except ValueError:
            continue
        if value < 0:
            continue
        return {
            "raw": match.group(0).strip(),
            "value": value,
            "currency": CURRENCY_MAP.get(curr_key, curr_key),
        }
    return None


def _detect_billing_cycle(text: str) -> str:
    lower = text.lower()
    if re.search(r"\b(per month|/month|/mo|monthly|each month|every month)\b", lower):
        return "monthly"
    if re.search(r"\b(per year|/year|/yr|annual|annually|yearly|each year|every year)\b", lower):
        return "yearly"
    if re.search(r"\b(per week|/week|weekly|every week)\b", lower):
        return "weekly"
    if re.search(r"\b(per quarter|quarterly|every 3 months)\b", lower):
        return "quarterly"
    if re.search(r"\b(one-time|one time|upfront|single payment)\b", lower):
        return "one-time"
    return "not specified"


def detect_hidden_costs(segments: List[Dict[str, object]]) -> Dict[str, object]:
    """Identify financial clauses and compute conservative cost estimates."""
    sentences = _split_sentences(segments)
    detected_items: List[Dict[str, object]] = []
    seen_keys = set()

    has_free_trial = False
    has_auto_renewal = False
    has_cancellation_fee = False
    has_late_fee = False
    has_processing_fee = False

    detected_currency: Optional[str] = None
    monthly_fee_val: Optional[float] = None
    yearly_fee_val: Optional[float] = None
    weekly_fee_val: Optional[float] = None
    one_time_total = 0.0
    has_one_time_amount = False
    extra_fees_total = 0.0
    has_extra_fee_amount = False
    free_trial_amount_mentioned = False

    for entry in sentences:
        sentence = entry["sentence"]
        source_ref = entry["source_ref"]
        amount_info = _parse_first_amount(sentence)
        pct_match = PERCENT_PATTERN.search(sentence)

        for rule_type, label, pattern, note in COST_RULES:
            if not pattern.search(sentence):
                continue

            if rule_type in ("monthly_fee", "yearly_fee", "weekly_fee") and not amount_info:
                if not re.search(
                    r"\b(fee|charge|price|cost|bill(?:ed|ing)?|pay(?:ment)?|subscription|plan|membership|dues|rent)\b",
                    sentence,
                    re.I,
                ):
                    continue

            dedupe_key = f"{rule_type}::{sentence[:72].lower()}"
            if dedupe_key in seen_keys:
                continue
            seen_keys.add(dedupe_key)

            if rule_type == "free_trial":
                has_free_trial = True
            elif rule_type == "auto_renewal":
                has_auto_renewal = True
            elif rule_type == "cancellation_fee":
                has_cancellation_fee = True
            elif rule_type == "late_fee":
                has_late_fee = True
            elif rule_type == "processing_fee":
                has_processing_fee = True

            if amount_info and not detected_currency:
                detected_currency = str(amount_info["currency"])

            billing_cycle = _detect_billing_cycle(sentence)
            if amount_info:
                amount_text = str(amount_info["raw"])
                numeric_amount: Optional[float] = float(amount_info["value"])
            elif pct_match:
                amount_text = f"{pct_match.group(1)}% (exact dollar amount not specified)"
                numeric_amount = None
            else:
                amount_text = "Amount not specified"
                numeric_amount = None

            if rule_type == "free_trial" and amount_info:
                free_trial_amount_mentioned = True
                if billing_cycle == "monthly" and monthly_fee_val is None and float(amount_info["value"]) > 0:
                    monthly_fee_val = float(amount_info["value"])
            elif rule_type == "monthly_fee" and amount_info and monthly_fee_val is None and float(amount_info["value"]) > 0:
                monthly_fee_val = float(amount_info["value"])
            elif rule_type == "yearly_fee" and amount_info and yearly_fee_val is None and float(amount_info["value"]) > 0:
                yearly_fee_val = float(amount_info["value"])
            elif rule_type == "weekly_fee" and amount_info and weekly_fee_val is None and float(amount_info["value"]) > 0:
                weekly_fee_val = float(amount_info["value"])
            elif rule_type == "one_time_fee" and amount_info:
                one_time_total += float(amount_info["value"])
                has_one_time_amount = True
            elif rule_type in ("processing_fee", "deposit") and amount_info:
                extra_fees_total += float(amount_info["value"])
                has_extra_fee_amount = True

            detected_items.append(
                {
                    "id": f"cost-{len(detected_items) + 1}",
                    "type": rule_type,
                    "label": label,
                    "amount_text": amount_text,
                    "numeric_amount": numeric_amount,
                    "currency": str(amount_info["currency"]) if amount_info else None,
                    "billing_cycle": billing_cycle,
                    "original_evidence": sentence,
                    "source_ref": source_ref,
                    "notes": note,
                }
            )

    est_monthly: Optional[float] = None
    est_yearly: Optional[float] = None
    basis_parts: List[str] = []

    if monthly_fee_val is not None:
        est_monthly = round(monthly_fee_val, 2)
        est_yearly = round(monthly_fee_val * 12, 2)
        basis_parts.append(f"monthly rate of {_format_currency(monthly_fee_val, detected_currency)} × 12 months")
    elif yearly_fee_val is not None:
        est_yearly = round(yearly_fee_val, 2)
        est_monthly = round(yearly_fee_val / 12, 2)
        basis_parts.append(f"annual rate of {_format_currency(yearly_fee_val, detected_currency)} ÷ 12 months")
    elif weekly_fee_val is not None:
        est_yearly = round(weekly_fee_val * 52, 2)
        est_monthly = round((weekly_fee_val * 52) / 12, 2)
        basis_parts.append(f"weekly rate of {_format_currency(weekly_fee_val, detected_currency)} × 52 weeks")

    initial_payment: Optional[float] = None
    if has_free_trial and not has_one_time_amount and not has_extra_fee_amount:
        initial_payment = 0.0
    elif has_one_time_amount:
        initial_payment = one_time_total + (extra_fees_total if has_extra_fee_amount else 0.0)
    elif has_extra_fee_amount:
        initial_payment = extra_fees_total + (monthly_fee_val or yearly_fee_val or 0.0)
    elif monthly_fee_val is not None and not free_trial_amount_mentioned:
        initial_payment = monthly_fee_val
    elif yearly_fee_val is not None:
        initial_payment = yearly_fee_val

    additional_charges: Optional[float] = (
        round(one_time_total + extra_fees_total, 2)
        if (has_one_time_amount or has_extra_fee_amount)
        else None
    )

    total_12_month: Optional[float] = None
    if est_yearly is not None:
        total_12_month = round(est_yearly + (additional_charges or 0.0), 2)
        if additional_charges and additional_charges > 0:
            basis_parts.append(
                f"plus {_format_currency(additional_charges, detected_currency)} in upfront/processing/deposit charges"
            )
    elif additional_charges is not None:
        total_12_month = additional_charges
        basis_parts.append("sum of specified one-time/additional charges only (no recurring rate specified)")

    has_sufficient_data = any(
        val is not None for val in (est_monthly, est_yearly, additional_charges)
    )

    estimates = {
        "currency": detected_currency,
        "initial_payment_text": (
            f"{_format_currency(0.0, detected_currency)} (free trial)"
            if (has_free_trial and initial_payment == 0.0)
            else (_format_currency(initial_payment, detected_currency) if initial_payment is not None else "Amount not specified")
        ),
        "initial_payment_numeric": initial_payment,
        "estimated_monthly_text": (
            _format_currency(est_monthly, detected_currency) if est_monthly is not None else "Amount not specified"
        ),
        "estimated_monthly_numeric": est_monthly,
        "estimated_yearly_text": (
            _format_currency(est_yearly, detected_currency) if est_yearly is not None else "Amount not specified"
        ),
        "estimated_yearly_numeric": est_yearly,
        "additional_charges_text": (
            _format_currency(additional_charges, detected_currency)
            if additional_charges is not None
            else (
                "Amount not specified (conditional fees mentioned)"
                if (has_cancellation_fee or has_late_fee or has_processing_fee)
                else "Not found in supplied text"
            )
        ),
        "additional_charges_numeric": additional_charges,
        "total_estimated_12_month_text": (
            _format_currency(total_12_month, detected_currency) if total_12_month is not None else "Amount not specified"
        ),
        "total_estimated_12_month_numeric": total_12_month,
        "calculation_basis": (
            f"Estimated from supplied figures: {'; '.join(basis_parts)}. Conditional penalties "
            "(such as late or cancellation fees) are excluded from the recurring estimate."
            if basis_parts
            else "Insufficient numerical pricing data found in the supplied document to calculate a total estimate."
        ),
        "has_sufficient_data": has_sufficient_data,
    }

    return {
        "detected_items": detected_items,
        "estimates": estimates,
        "has_free_trial": has_free_trial,
        "has_auto_renewal": has_auto_renewal,
        "has_cancellation_fee": has_cancellation_fee,
        "has_late_fee": has_late_fee,
        "has_processing_fee": has_processing_fee,
    }
