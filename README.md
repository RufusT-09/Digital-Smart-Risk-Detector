# 🛡️ UPI SENTINEL
### Think Before You Pay. Stay Protected.

**An AI-Powered Digital Payment Safety & Fraud Prevention Platform**

UPI Sentinel is an intelligent digital payment safety platform designed to help users identify potential scams and make safer payment decisions. It goes beyond traditional scam detection by analysing messages, screenshots, payment situations, and emotional manipulation tactics to identify suspicious activities before users proceed with a payment.

With multilingual support, AI-powered analysis, explainable risk scoring, and interactive scam awareness tools, UPI Sentinel aims to make digital payments safer, smarter, and more accessible to everyone.

---

## ✨ Why UPI Sentinel?

Digital payment scams are becoming increasingly sophisticated. Fraudsters exploit urgency, fear, trust, and lack of awareness to manipulate people into making unsafe transactions.

**UPI Sentinel acts as a personal payment safety shield**, helping users recognise warning signs, understand potential risks, and take informed decisions before paying.

## 🚀 Key Features

### 1. 🤖 AI Scam Message Analyzer
- Analyses suspicious messages to identify potential scams.
- Generates a transparent risk score using weighted backend rules.
- Provides structured AI explanations through Gemini.
- Automatically switches to a clearly labelled rule-based fallback when AI is unavailable.
- Includes 15 fictional sample messages (10 scam and 5 legitimate) for instant testing.

### 2. 📸 Smart Screenshot Scanner
- Upload screenshots in PNG, JPG, and JPEG formats.
- Extracts text using Gemini Vision OCR.
- Supports in-browser Tesseract.js OCR as a fallback.
- Allows users to edit extracted text before analysis.
- Validates uploaded files for size, MIME type, and file signatures.

### 3. 💳 Payment Context Risk Assessment
Evaluates the overall payment situation using factors such as:
- Payment amount and purpose.
- Recipient familiarity.
- Source of the payment request.
- Urgency and emotional pressure.
- Suspicious PIN or QR-code requests.
- Remote-access application prompts.

### 4. 🧠 Explainable AI Risk Scoring
- Provides an understandable risk score.
- Explains the factors contributing to the detected risk.
- Helps users understand why a payment situation may be suspicious.
- Combines transparent backend scoring with AI-generated explanations.

### 5. 🔍 Suspicious Phrase Highlighter
- Highlights potentially dangerous phrases in submitted messages.
- Identifies suspicious language associated with common scam tactics.
- Helps users recognise warning signs directly within the message.

### 6. 🎭 Emotional Manipulation Detector
Identifies common psychological manipulation techniques:
- Fear
- Urgency
- Reward
- Authority Impersonation
- Trust Exploitation
- Threats

Displays relevant text excerpts with localised explanations to improve user awareness.

### 7. 🌐 Multilingual Experience
- Complete interface support in English, Tamil, and Hindi.
- Cross-language message analysis.
- Users can submit a message in one language and receive explanations in another.
- Maintains consistent risk scoring across supported languages.

### 8. 📚 Scam Learning Centre
- 10 interactive fictional scam scenarios.
- Educational activities to improve scam awareness.
- Tracks learning progress using SQLite.
- Records accuracy and points.

### 9. 🛡️ Safety Checklist
Provides users with essential safety reminders to consider before proceeding with a digital payment, encouraging careful verification and informed decisions.

### 10. 👥 Trusted Circle
- Add trusted contacts.
- Obtain explicit consent before sharing scan records.
- Simulate in-app review responses.
- Demonstrates a prototype for collaborative payment safety.

*Note: This is a simulated prototype. It does not send real SMS, WhatsApp, or email notifications.*

### 11. 📖 Scam Pattern Explainer & Quiz
- Explains 10 common scam categories.
- Provides educational content in English, Tamil, and Hindi.
- Includes an interactive quiz to reinforce learning.

### 12. 📊 History, Profile & Privacy
- View previous scan records.
- Search and filter analysis history.
- Inspect individual scan details.
- Delete individual records or clear all history.
- Manage language preferences.
- Review privacy disclosures.

### 13. 🎮 Demo Mode
- Explore the platform without creating an account.
- One-click access to fictional sample records.
- Experience the platform's major features immediately.

---

## 🧰 Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express |
| Database | SQLite (`node:sqlite`) |
| AI Integration | Google Gemini API |
| OCR | Tesseract.js, Gemini Vision |
| Authentication | Scrypt, HMAC-SHA256 |
| API Communication | REST APIs |

---

## 🔐 Security & Privacy

Security and user privacy are important design considerations in UPI Sentinel.

- **Secure API Integration:** Gemini API requests are handled on the server side. API keys are never exposed to the browser.
- **Password Protection:** Passwords are hashed using per-user salted `scrypt`.
- **Session Security:** HMAC-SHA256 Bearer session tokens are stored in server memory.
- **Database Protection:** Parameterized SQLite queries help prevent SQL injection.
- **User Data Isolation:** Strict ownership checks are applied to user-specific database operations.
- **Safe Input Handling:** Submitted messages and extracted screenshot text are treated as untrusted data and are never executed or automatically opened as links.
- **Sensitive Information Protection:** The application does not collect, transmit, or store UPI PINs, OTPs, CVVs, or banking passwords.

---

## ⚙️ Getting Started

Follow these steps to run UPI Sentinel on your local machine.

### Prerequisites
- Node.js
- npm
- Gemini API key (optional)

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the Project Folder

```bash
cd <PROJECT_FOLDER>
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Refer to `.env.example` and configure the required environment variables.

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```

The Gemini API key is optional. Without it, the application uses local rule-based risk scoring and in-browser Tesseract.js OCR.

### 5. Start the Development Server

```bash
npm run dev
```

### 6. Build for Production

```bash
npm run build
```

### 7. Start the Production Server

```bash
npm start
```

---

## 🧪 Testing Without an API Key

UPI Sentinel supports fallback functionality when the Gemini API key is unavailable.

| Feature | Without Gemini API |
|---|---|
| Rule-based Risk Scoring | Available |
| AI-generated Explanations | Rule-based fallback |
| Screenshot Text Extraction | Tesseract.js OCR |
| Message Analysis | Available |
| Demo Mode | Available |

---

## 🎯 Our Vision

We believe digital payment safety should not be complicated or limited to technical experts.

UPI Sentinel aims to empower individuals with the knowledge and tools needed to recognise suspicious activities, understand digital payment risks, and make safer financial decisions.

**Don't just detect scams. Understand them. Prevent them.**

### 🛡️ UPI SENTINEL — Think Before You Pay. Stay Protected.

---

*Disclaimer: UPI Sentinel is an educational and preventive prototype. Its analysis provides risk indicators, not a guarantee that a transaction or message is safe or fraudulent. Always independently verify payment requests through trusted channels.*