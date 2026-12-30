# GOTCHA — Digital Decision Awareness Assistant

**"Don't Just Click. Understand Before You Agree."**

GOTCHA helps users inspect digital agreements, Terms and Conditions, privacy policies, subscriptions, app permission descriptions, and side-by-side offers—always pairing plain-English explanations with verbatim evidence from the supplied document.

> **Important Notice**: GOTCHA is an informational awareness assistant, not a lawyer or financial adviser. It does not inspect live device permissions or application code beyond the text you supply.

## Features

- **PDF Contract Analyzer**: Multi-page PDF extraction in memory with page references (`[Page N]`), magic-byte validation, and 10 MB upload limit.
- **Terms & Conditions Summarizer**: Structured 10-part summary keeping exceptions and conditions intact.
- **Digital Decision Assistant**: Explains app permission prompts, free-trial popups, shopping return rules, and privacy notices.
- **Hidden Cost Detector**: Identifies free trials, automatic renewals, recurring rates, cancellation charges, late fees, and processing fees. Shows `"Amount not specified"` when prices are missing.
- **Personal Data Awareness Map**: Visualizes 8 privacy categories (`Location`, `Email`, `Contact`, `Device`, `Personal ID`, `Usage`, `Financial`, `Third-party data sharing`), clearly distinguishing mentioned, ambiguous, and absent terms.
- **Evidence-Based Risk Highlights**: Every highlight presents the original clause, plain-English explanation, why it matters, what to check, and automated verbatim match status.
- **What Happens If I Agree?**: Hedged consequence walkthrough grounded strictly in supplied clauses.
- **Question Generator**: Interactive checklist tailored to the clauses detected in the document.
- **Ask GOTCHA**: Document-grounded Q&A citing exact supporting sentences—or clearly stating when insufficient information exists.
- **Risk Comparison Mode**: Side-by-side comparison across 8 dimensions supporting both text and PDF inputs.

## Tech Stack (Live App Runtime)

- **Backend**: Node.js, Express, TypeScript (`server.ts`, `server/*.ts`)
- **PDF Processing**: `pdfjs-dist` (in-memory page-by-page extraction)
- **AI**: Google Gemini API (`@google/genai` SDK via Interactions API on the server)
- **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide Icons, Recharts

## Commands

```bash
# Install dependencies
npm install

# Run analyzer unit tests
npx tsx tests/analyzer.test.ts

# Start development server (port 3000)
npm run dev

# Build for production
npm run build
```

## Environment Variables

Configure `GEMINI_API_KEY` via **Settings > Secrets** (or `.env` locally; see `.env.example`). Keys are accessed exclusively on the server.
