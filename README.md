# UPI Sentinel

**Think Before You Pay. Stay Protected.**

UPI Sentinel is an AI-powered digital payment safety and fraud prevention platform built with React, TypeScript, Vite, Tailwind CSS, Express, SQLite (`node:sqlite`), Tesseract.js OCR, and server-side Gemini API integration.

## Features

- **Landing Page & Demo Mode** — Explore immediately without registering via one-click Demo Mode seeded with clearly labeled fictional sample records.
- **Multilingual UI & Cross-Language Analysis (EN / தமிழ் / हिन्दी)** — Switch the entire interface across English, Tamil, and Hindi. Analyze a message written in one language and request explanations in another while keeping risk scoring consistent.
- **AI Scam Message Analyzer** — Transparent weighted backend scoring combined with Gemini structured JSON explanations (with automatic, clearly labeled rule-based fallback if the AI service is unavailable). Includes 15 one-click fictional examples (10 scam + 5 legitimate).
- **Screenshot Scanner** — Drag-and-drop PNG/JPG/JPEG upload (5 MB max, MIME & magic-byte validation), preview, Gemini Vision OCR with real in-browser Tesseract.js fallback, editable extracted text, and full risk analysis.
- **Payment Context Risk Assessment** — Evaluates payment amount, recipient familiarity, purpose, request source, urgency, emotional pressure, PIN/QR-to-receive requests, and remote-access app prompts.
- **Emotional Manipulation Detector** — Identifies Fear, Urgency, Reward, Authority Impersonation, Trust Exploitation, and Threats with text excerpts and localized explanations.
- **Scam Pattern Explainer & Quiz** — 10 educational categories in English, Tamil, and Hindi plus an interactive quiz.
- **Trusted Circle (Simulated Prototype)** — Add trusted contacts, grant explicit consent before sharing a scan record, and simulate in-app review responses. No real SMS, WhatsApp, or email notifications are sent.
- **Scam Learning Centre** — 10 interactive fictional scenarios with SQLite-backed completion tracking, accuracy, and points.
- **Scan History, Profile & Privacy Controls** — Search, filter, inspect details, delete individual records or clear all history, update language preference, and review privacy disclosures.

## Security Safeguards

- Server-side Gemini API calls only (`process.env.GEMINI_API_KEY`); no keys exposed to the browser.
- Per-user salted `scrypt` password hashing and HMAC-SHA256 Bearer session tokens stored in memory only.
- Parameterized SQLite queries across all tables with strict user-ownership checks (`WHERE id = ? AND user_id = ?`).
- User-submitted messages and screenshot text are treated strictly as untrusted data and never executed or opened as links.
- Never collects, transmits, or stores UPI PIN, OTP, CVV, or banking passwords.

## Running Locally

```bash
npm install
npm run dev
```

For production build:

```bash
npm run build
npm start
```

Configure optional environment variables (see `.env.example`):

- `GEMINI_API_KEY` — Enables live Gemini explanations and Vision OCR. When unset, the app transparently runs local rule-based scoring and in-browser Tesseract.js OCR.
- `PORT` — Server port (defaults to `3000`).
