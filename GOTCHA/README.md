# GOTCHA — AI-Powered Digital Decision Awareness Assistant

**"Don't Just Click. Understand Before You Agree."**

GOTCHA helps users understand digital agreements, contracts, Terms and Conditions, privacy policies, subscriptions, app permission descriptions, and side-by-side offers—always pairing plain-English explanations with verbatim evidence from the supplied text.

> **Disclaimer**: GOTCHA is an informational awareness assistant, not a lawyer or financial adviser. It never inspects actual device permissions or hidden app code beyond the wording you supply.

## Project Folder Structure

```text
GOTCHA/
├── app.py
├── requirements.txt
├── README.md
├── .env.example
├── .gitignore
├── analyzer/
│   ├── __init__.py
│   ├── pdf_reader.py
│   ├── cost_detector.py
│   └── privacy_detector.py
├── templates/
│   ├── index.html
│   └── results.html
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── sample_documents/
│   ├── cloudstream_subscription_terms.txt
│   ├── apex_fitness_membership.txt
│   ├── novamail_privacy_notice.txt
│   ├── metrostay_rental_agreement.txt
│   └── comparison_plans_pair.txt
├── tests/
│   └── test_analyzer.py
└── screenshots/
```

## Setup (Visual Studio Code / Local Python)

```bash
cd GOTCHA

# 1. Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate   # On Windows: .venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure environment variables
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY

# 4. Run unit tests
pytest tests/test_analyzer.py

# 5. Start the Flask application
python app.py
```

Then open `http://localhost:5000` in your browser.

## Implemented Features

- **Module 1: PDF Contract Analyzer** — multi-page `pypdf` extraction with `[Page N]` attribution, magic-byte validation, 10 MB limit, and encrypted/empty/scanned PDF detection.
- **Module 2: Terms & Conditions Summarizer** — structured 10-part summary keeping exceptions and conditions intact.
- **Module 3: Digital Decision Awareness Assistant** — explains app permission prompts, free-trial popups, and checkout policies without claiming to inspect live devices.
- **Hidden Cost Detector** — identifies free trials, auto-renewals, recurring rates, cancellation charges, late fees, and processing fees (`Amount not specified` when missing).
- **Personal Data Awareness Map** — evaluates 8 categories, distinguishing `mentioned`, `ambiguous`, and `not_found`.
- **Evidence-Based Risk Highlights** — original clause + simple explanation + why it matters + verbatim quote verification.
- **What Happens If I Agree?** — careful consequence notes grounded in supplied clauses.
- **Question Generator** — tailored checklist tied to the document.
- **Ask GOTCHA** — document-grounded Q&A endpoint (`/api/ask`) returning verbatim quotes or clear notice when insufficient info exists.
- **Risk Comparison Mode** — side-by-side 8-dimension comparison supporting text or PDF inputs.

## Known Limitations

- Scanned image-only PDFs require OCR before upload (GOTCHA detects and reports them clearly).
- Analysis sessions are stored strictly in ephemeral server memory (cleared on server restart) so uploaded agreements are not saved to disk.
- Long documents exceeding 65,000 characters are truncated for single-pass AI analysis while flagging truncation in the UI.
