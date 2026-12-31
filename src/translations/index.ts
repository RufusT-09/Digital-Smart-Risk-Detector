import type { LangCode } from '../types';

export interface Translations {
  brand: string;
  tagline: string;
  nav: {
    home: string;
    howItWorks: string;
    features: string;
    safety: string;
    dashboard: string;
    analyzer: string;
    scanner: string;
    context: string;
    emotions: string;
    explainer: string;
    circle: string;
    learning: string;
    history: string;
    profile: string;
    privacy: string;
    signIn: string;
    signOut: string;
    demoMode: string;
  };
  landing: {
    heroTitle: string;
    heroSubtitle: string;
    ctaScan: string;
    ctaExplore: string;
    tryDemo: string;
    featuresTitle: string;
    featuresSubtitle: string;
    howTitle: string;
    disclaimerTitle: string;
    disclaimerText: string;
    featureList: Array<{ title: string; desc: string }>;
    steps: Array<{ num: string; title: string; desc: string }>;
    benefitsTitle: string;
    benefits: Array<{ title: string; desc: string }>;
    footerCopy: string;
  };
  auth: {
    loginTitle: string;
    registerTitle: string;
    loginSubtitle: string;
    registerSubtitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    password: string;
    passwordPlaceholder: string;
    confirmPassword: string;
    confirmPasswordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    rememberMe: string;
    rememberMeHint: string;
    forgotPassword: string;
    forgotTitle: string;
    forgotSubtitle: string;
    sendResetBtn: string;
    backToLogin: string;
    forgotHonestBadge: string;
    loginBtn: string;
    registerBtn: string;
    loggingIn: string;
    creatingAccount: string;
    orDivider: string;
    demoBtn: string;
    demoNote: string;
    switchToRegister: string;
    switchToRegisterLink: string;
    switchToLogin: string;
    switchToLoginLink: string;
    termsPrefix: string;
    termsLink: string;
    termsAnd: string;
    privacyLink: string;
    termsModalTitle: string;
    termsSummary: string;
    privacySummary: string;
    closeBtn: string;
    protectedNotice: string;
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    passwordRequired: string;
    passwordMinLength: string;
    passwordMismatch: string;
    termsRequired: string;
    loginSuccess: string;
    registerSuccess: string;
    logoutSuccess: string;
    demoSuccess: string;
    securityPoints: string[];
    shieldCaptionTitle: string;
    shieldCaptionDesc: string;
    backHome: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    demoNotice: string;
    totalAnalyzed: string;
    highRisk: string;
    mediumRisk: string;
    lowRisk: string;
    quickActions: string;
    actionMessage: string;
    actionScreenshot: string;
    actionContext: string;
    actionLearn: string;
    riskDistribution: string;
    commonPatterns: string;
    dailyTip: string;
    recentScans: string;
    noScansYet: string;
    viewAll: string;
    checklist: {
      title: string;
      subtitle: string;
      progressLabel: string;
      resetBtn: string;
      yes: string;
      no: string;
      notSure: string;
      riskTag: string;
      cautionTag: string;
      safeTag: string;
      reminderTitle: string;
      reminderText: string;
      completePrompt: string;
      summaryTitle: string;
      riskyCount: string;
      unsureCount: string;
      safeCount: string;
      flaggedTitle: string;
      noFlagsNote: string;
      recVerifyFirst: string;
      recVerifyFirstDesc: string;
      recBeCautious: string;
      recBeCautiousDesc: string;
      recReviewBeforePaying: string;
      recReviewBeforePayingDesc: string;
      questions: Array<{
        id: string;
        text: string;
        riskExplanation: string;
        unsureExplanation: string;
      }>;
    };
  };
  analyzer: {
    title: string;
    subtitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    inputLang: string;
    explainLang: string;
    analyzeBtn: string;
    analyzing: string;
    clearBtn: string;
    examplesTitle: string;
    fictionalTag: string;
    scamExamples: string;
    legitExamples: string;
    saveHistoryBtn: string;
    savedMsg: string;
    signInToSave: string;
    autoDetect: string;
  };
  result: {
    scoreLabel: string;
    confidence: string;
    engineAi: string;
    engineFallback: string;
    riskLow: string;
    riskMedium: string;
    riskHigh: string;
    summary: string;
    indicators: string;
    emotions: string;
    warningSigns: string;
    recommendations: string;
    disclaimer: string;
    detected: string;
    notDetected: string;
    excerpt: string;
    whySuspicious: string;
    explainTitle: string;
    explainSubtitle: string;
    whyScoreTitle: string;
    factorBreakdownTitle: string;
    statusDetected: string;
    statusNotDetected: string;
    statusUncertain: string;
    pointsSuffix: string;
    qualitativeLabel: string;
    shareOfScore: string;
    reconciliationTitle: string;
    factorSubtotal: string;
    finalTotal: string;
    detectedWarningsTitle: string;
    noDetectedWarnings: string;
    uncertainInfoTitle: string;
    bandLow: string;
    bandMedium: string;
    bandHigh: string;
    showBreakdown: string;
    hideBreakdown: string;
    highlighterTitle: string;
    highlighterSubtitle: string;
    highlightHighRisk: string;
    highlightUrgency: string;
    highlightSensitive: string;
    clickPhraseHint: string;
    selectedPhraseTitle: string;
    detectedPhrasesListTitle: string;
    noPhrasesDetected: string;
    contextCautionNote: string;
    originalMessageLabel: string;
    clearSelection: string;
  };
  scanner: {
    title: string;
    subtitle: string;
    dropPrompt: string;
    supportedFormats: string;
    extracting: string;
    extractingLocal: string;
    extractedText: string;
    extractedHint: string;
    analyzeExtracted: string;
    clearUpload: string;
    safetyNotice: string;
  };
  context: {
    title: string;
    subtitle: string;
    amount: string;
    recipientType: string;
    purpose: string;
    source: string;
    isKnown: string;
    isUrgent: string;
    isPressured: string;
    involvesHook: string;
    asksPinQr: string;
    asksRemoteApp: string;
    notes: string;
    notesPlaceholder: string;
    assessBtn: string;
    verifyDisclaimer: string;
    yes: string;
    no: string;
  };
  emotions: {
    title: string;
    subtitle: string;
    inputLabel: string;
    detectBtn: string;
    tryExample: string;
    categories: Record<string, string>;
  };
  explainer: {
    title: string;
    subtitle: string;
    howItWorks: string;
    warningSigns: string;
    prevention: string;
    quizTitle: string;
    quizSubtitle: string;
    checkAnswer: string;
    nextQuestion: string;
  };
  circle: {
    title: string;
    subtitle: string;
    simulatedNotice: string;
    addContactTitle: string;
    name: string;
    email: string;
    relationship: string;
    addBtn: string;
    requestTitle: string;
    selectContact: string;
    selectScan: string;
    consentLabel: string;
    noteLabel: string;
    sendRequestBtn: string;
    reviewsTitle: string;
    simulateResponse: string;
    looksSuspicious: string;
    needsVerification: string;
    unableDetermine: string;
    pending: string;
    responded: string;
    emptyContacts: string;
    emptyReviews: string;
  };
  learning: {
    title: string;
    subtitle: string;
    completedLabel: string;
    accuracyLabel: string;
    pointsLabel: string;
    submitAnswer: string;
    correct: string;
    incorrect: string;
    keyTakeaways: string;
    signInProgress: string;
  };
  history: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allRisks: string;
    allTypes: string;
    clearAll: string;
    confirmClear: string;
    cancel: string;
    deleteBtn: string;
    viewDetails: string;
    close: string;
    empty: string;
    dateCol: string;
    typeCol: string;
    summaryCol: string;
    scoreCol: string;
    levelCol: string;
    actionsCol: string;
  };
  profile: {
    title: string;
    subtitle: string;
    accountInfo: string;
    fullName: string;
    email: string;
    preferredLanguage: string;
    saveBtn: string;
    saved: string;
    privacyTitle: string;
    autoSaveLabel: string;
    consentDefaultLabel: string;
    neverCollectedTitle: string;
    neverCollectedDesc: string;
    retentionTitle: string;
    retentionDesc: string;
    signOutBtn: string;
  };
  common: {
    loading: string;
    error: string;
    save: string;
    cancel: string;
    remove: string;
    signInPrompt: string;
  };
}

export const TRANSLATIONS: Record<LangCode, Translations> = {
  en: {
    brand: 'UPI Sentinel',
    tagline: 'Think Before You Pay. Stay Protected.',
    nav: {
      home: 'Home',
      howItWorks: 'How It Works',
      features: 'Features',
      safety: 'Safety',
      dashboard: 'Dashboard',
      analyzer: 'Message Analyzer',
      scanner: 'Screenshot Scanner',
      context: 'Payment Context',
      emotions: 'Emotion Detector',
      explainer: 'Scam Explainer',
      circle: 'Trusted Circle',
      learning: 'Learning Centre',
      history: 'Scan History',
      profile: 'Profile',
      privacy: 'Privacy & Security',
      signIn: 'Sign In',
      signOut: 'Sign Out',
      demoMode: 'Demo Mode',
    },
    landing: {
      heroTitle: 'Think Before You Pay. Stay Protected.',
      heroSubtitle:
        'Your intelligent payment safety companion. Detect suspicious payment requests, understand digital scams and make safer payment decisions with AI.',
      ctaScan: 'Scan a Suspicious Message',
      ctaExplore: 'Explore How It Works',
      tryDemo: 'Try Demo Mode',
      featuresTitle: 'Complete payment protection before money leaves your account',
      featuresSubtitle:
        'Instead of checking only a UPI ID, UPI Sentinel inspects the message text, screenshot content, psychological pressure, and transaction context together.',
      howTitle: 'How UPI Sentinel helps you decide safely',
      disclaimerTitle: 'Honest risk estimation, never false guarantees',
      disclaimerText:
        'Risk scores are automated estimates designed to support safer judgment. They cannot verify a real bank account or guarantee a transaction is safe or fraudulent. UPI Sentinel never asks for or stores your UPI PIN, OTP, or banking password.',
      featureList: [
        {
          title: 'AI Scam Detection',
          desc: 'Weighted backend rules combined with Gemini explanations catch KYC lures, OTP theft, fake refunds, and QR traps in English, Tamil, and Hindi.',
        },
        {
          title: 'Payment Risk Assessment',
          desc: 'Evaluates recipient familiarity, amount, payment purpose, urgency, and pressure to spot risky situations even without a suspicious link.',
        },
        {
          title: 'Emotional Manipulation Detection',
          desc: 'Highlights fear, urgency, rewards, authority impersonation, trust exploitation, and threats—explaining how wording pressures quick mistakes.',
        },
        {
          title: 'Multilingual Safety Assistance',
          desc: 'Switch the full interface freely between English, Tamil, and Hindi, and analyze a message in one language with explanations in another.',
        },
        {
          title: 'Trusted Circle Protection',
          desc: 'Share a suspicious request—only with explicit consent—for a simulated second opinion from family or friends before paying.',
        },
      ],
      steps: [
        {
          num: '01',
          title: 'Paste text, upload a screenshot, or describe the payment',
          desc: 'Submit an SMS, WhatsApp forward, email, screenshot image, or transaction scenario.',
        },
        {
          num: '02',
          title: 'Inspect indicators, psychology, and weighted risk score',
          desc: 'Transparent scoring evaluates indicator combinations alongside emotional tactics.',
        },
        {
          num: '03',
          title: 'Verify independently or consult a trusted contact',
          desc: 'Read clear recommendations in English, Tamil, or Hindi before approving any UPI request.',
        },
      ],
      benefitsTitle: 'Built for everyday digital payment confidence',
      benefits: [
        {
          title: 'Consistent scoring across languages',
          desc: 'Risk scores stay identical whether explanations are rendered in English, Tamil, or Hindi.',
        },
        {
          title: 'Private by design',
          desc: 'Passwords are salted and hashed on the server. Banking PINs, OTPs, and passwords are never requested.',
        },
        {
          title: 'Works even offline from AI',
          desc: 'If live AI explanations are unavailable, the local rule-based engine runs transparently and labels fallback mode.',
        },
      ],
      footerCopy: 'UPI Sentinel — Digital Payment Safety Platform. Think Twice. Pay Once.',
    },
    auth: {
      loginTitle: 'Welcome Back!',
      registerTitle: 'Create Your Account',
      loginSubtitle: 'Your digital payment safety starts here.',
      registerSubtitle: 'Set up your personal account to save scans, manage trusted contacts, and track progress.',
      fullName: 'Full name',
      fullNamePlaceholder: 'Enter your full name',
      email: 'Email address',
      emailPlaceholder: 'you@example.com',
      password: 'Password',
      passwordPlaceholder: 'At least 8 characters',
      confirmPassword: 'Confirm password',
      confirmPasswordPlaceholder: 'Re-enter your password',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      rememberMe: 'Remember me',
      rememberMeHint: 'Extends session token to 30 days in this browser tab.',
      forgotPassword: 'Forgot password?',
      forgotTitle: 'Reset your password',
      forgotSubtitle: 'Enter the email address associated with your account.',
      sendResetBtn: 'Request Reset Info',
      backToLogin: 'Back to Login',
      forgotHonestBadge: 'Prototype Notice',
      loginBtn: 'Login',
      registerBtn: 'Create Account',
      loggingIn: 'Signing in...',
      creatingAccount: 'Creating account...',
      orDivider: 'or',
      demoBtn: 'Continue as Guest / Demo Mode',
      demoNote: 'Demo Mode loads clearly labeled fictional sample records with no registration required.',
      switchToRegister: 'New to UPI Sentinel?',
      switchToRegisterLink: 'Create an Account',
      switchToLogin: 'Already have an account?',
      switchToLoginLink: 'Log in',
      termsPrefix: 'I agree to the',
      termsLink: 'Terms of Use',
      termsAnd: 'and',
      privacyLink: 'Privacy Policy',
      termsModalTitle: 'Terms of Use & Privacy Policy',
      termsSummary:
        'UPI Sentinel provides automated risk estimates to help you pause and think before making a digital payment. Scores cannot verify real bank accounts or guarantee that a transaction is safe or fraudulent.',
      privacySummary:
        'Your password is stored using a salted cryptographic hash (scrypt) and never in plain text. Your scan history, trusted contacts, and learning progress stay strictly isolated to your account in the local database. UPI Sentinel never asks for your UPI PIN, OTP, CVV, or banking password.',
      closeBtn: 'Close',
      protectedNotice: 'Please sign in or continue in Demo Mode to access your private dashboard.',
      nameRequired: 'Please enter your full name (at least 2 characters).',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      passwordRequired: 'Please enter your password.',
      passwordMinLength: 'Password must be at least 8 characters long.',
      passwordMismatch: 'Passwords do not match.',
      termsRequired: 'Please agree to the Terms and Privacy Policy to continue.',
      loginSuccess: 'Welcome back! Signed in successfully.',
      registerSuccess: 'Account created! Redirecting to your dashboard.',
      logoutSuccess: 'You have been signed out safely.',
      demoSuccess: 'Entered Demo Mode with fictional sample data.',
      securityPoints: [
        'Salted scrypt password hashing — never stored in plain text.',
        'Private records strictly scoped to your authenticated account.',
        'Never requests UPI PIN, OTP, CVV, or bank credentials.',
      ],
      shieldCaptionTitle: 'Account-level protection, built for clarity',
      shieldCaptionDesc:
        'Keep your scan history, Trusted Circle reviews, and learning milestones private and organized.',
      backHome: 'Back to Home',
    },
    dashboard: {
      title: 'Safety Dashboard',
      subtitle: 'Review analyzed requests, common scam tactics, and your daily safety reminder.',
      demoNotice: 'Demo Mode — displaying clearly labeled fictional sample data.',
      totalAnalyzed: 'Messages Analyzed',
      highRisk: 'High Risk',
      mediumRisk: 'Medium Risk',
      lowRisk: 'Low Risk',
      quickActions: 'Quick Actions',
      actionMessage: 'Analyze Message',
      actionScreenshot: 'Scan Screenshot',
      actionContext: 'Check Payment Context',
      actionLearn: 'Learn About Scams',
      riskDistribution: 'Risk Distribution',
      commonPatterns: 'Common Suspicious Patterns',
      dailyTip: 'Daily Safety Tip',
      recentScans: 'Recent Scans',
      noScansYet: 'No scans saved yet. Run your first analysis to populate your dashboard.',
      viewAll: 'View all history',
      checklist: {
        title: 'Before You Pay – Safety Checklist',
        subtitle: 'Pause and answer 7 quick checks before approving any UPI payment. No PIN, OTP, or password is ever requested.',
        progressLabel: 'answered',
        resetBtn: 'Reset Checklist',
        yes: 'YES',
        no: 'NO',
        notSure: 'NOT SURE',
        riskTag: 'Potential risk',
        cautionTag: 'Needs check',
        safeTag: 'Safer signal',
        reminderTitle: 'Important UPI Safety Reminder',
        reminderText: 'Receiving money generally does not require entering a UPI PIN. UPI Sentinel never asks for or collects your actual UPI PIN, OTP, or banking password.',
        completePrompt: 'Answer all 7 questions to see your personalized pre-payment safety summary.',
        summaryTitle: 'Pre-Payment Safety Summary',
        riskyCount: 'Risky answers',
        unsureCount: 'Not sure',
        safeCount: 'Safer answers',
        flaggedTitle: 'Answers that indicate potential risks',
        noFlagsNote: 'No high-risk answers were selected, but always confirm the recipient name and amount inside your official UPI app before paying.',
        recVerifyFirst: 'VERIFY FIRST',
        recVerifyFirstDesc: 'Pause this payment. Multiple risk indicators or a sensitive-info request were flagged. Verify independently through an official channel or ask a trusted contact before proceeding.',
        recBeCautious: 'BE CAUTIOUS',
        recBeCautiousDesc: 'Some details are uncertain or risky. Confirm who is asking and why through a separate official method before transferring money.',
        recReviewBeforePaying: 'REVIEW BEFORE PAYING',
        recReviewBeforePayingDesc: 'Your answers show fewer warning signs, though this checklist cannot guarantee safety. Double-check the UPI name and exact amount inside your app.',
        questions: [
          {
            id: 'know_recipient',
            text: 'Do I personally know the recipient?',
            riskExplanation: 'Paying an unknown person carries higher scam and mistaken-transfer risk.',
            unsureExplanation: 'Confirm who actually owns the account before sending funds.',
          },
          {
            id: 'verified_source',
            text: 'Have I verified the recipient through an independent source?',
            riskExplanation: 'Caller IDs, SMS headers, and chat profiles can be spoofed—verify via an official app or known phone number.',
            unsureExplanation: 'Contact the person or business using a trusted number you already had.',
          },
          {
            id: 'understand_reason',
            text: 'Do I understand why I am making this payment?',
            riskExplanation: 'Never approve a payment whose exact purpose or amount feels unclear or unexpected.',
            unsureExplanation: 'Clarify the exact reason before opening your UPI app.',
          },
          {
            id: 'pressured',
            text: 'Is someone pressuring me to pay immediately?',
            riskExplanation: 'Urgent deadlines and threats are classic pressure tactics meant to stop you from checking.',
            unsureExplanation: 'Take a moment to pause; genuine payments can wait for verification.',
          },
          {
            id: 'asked_secret',
            text: 'Am I being asked to share my OTP, UPI PIN, or password?',
            riskExplanation: 'Genuine banks and support teams never ask for your OTP, UPI PIN, or password. Do not share them.',
            unsureExplanation: 'If you are unsure whether a request is asking for secrets, stop and verify officially.',
          },
          {
            id: 'trusted_qr',
            text: 'Am I scanning a QR code from a trusted source?',
            riskExplanation: 'Scanning an untrusted QR code sends money out of your account—it is never needed to receive money.',
            unsureExplanation: 'Avoid scanning forwarded QR codes from SMS, WhatsApp, or strangers.',
          },
          {
            id: 'verified_claim',
            text: 'Have I independently verified any refund, reward, or KYC request?',
            riskExplanation: 'Fake refunds, prizes, and expired-KYC alerts are leading causes of UPI fraud.',
            unsureExplanation: 'Check directly inside your official bank or merchant app before taking action.',
          },
        ],
      },
    },
    analyzer: {
      title: 'AI Scam Message Analyzer',
      subtitle: 'Paste an SMS, WhatsApp message, email, or payment request to inspect warning signs and manipulation tactics.',
      inputLabel: 'Suspicious message or notification',
      inputPlaceholder: 'Paste the message text here (English, Tamil, or Hindi)...',
      inputLang: 'Input language',
      explainLang: 'Explanation language',
      analyzeBtn: 'Analyze Message',
      analyzing: 'Analyzing...',
      clearBtn: 'Clear',
      examplesTitle: 'One-click fictional examples',
      fictionalTag: 'Fictional demo examples',
      scamExamples: 'Scam Examples (10)',
      legitExamples: 'Legitimate Examples (5)',
      saveHistoryBtn: 'Save to History',
      savedMsg: 'Saved to scan history.',
      signInToSave: 'Sign in or enter Demo Mode to save scans.',
      autoDetect: 'Auto-detect',
    },
    result: {
      scoreLabel: 'Estimated Risk Score',
      confidence: 'Confidence',
      engineAi: 'Gemini AI + Rule Engine',
      engineFallback: 'Rule-based fallback mode',
      riskLow: 'LOW RISK',
      riskMedium: 'MEDIUM RISK',
      riskHigh: 'HIGH RISK',
      summary: 'Summary',
      indicators: 'Detected Indicators',
      emotions: 'Emotional Manipulation Analysis',
      warningSigns: 'Warning Signs',
      recommendations: 'Recommended Safe Actions',
      disclaimer: 'Automated estimate only. A low score does not guarantee safety, and real bank accounts are not verified.',
      detected: 'Detected',
      notDetected: 'Not detected',
      excerpt: 'Relevant text',
      whySuspicious: 'Why this matters',
      explainTitle: 'Explainable AI Risk Score',
      explainSubtitle: 'Transparent breakdown of how each detected factor contributed to the 0–100 estimate.',
      whyScoreTitle: 'Why this score was assigned',
      factorBreakdownTitle: 'Factor-by-factor contribution',
      statusDetected: 'Detected',
      statusNotDetected: 'Not detected',
      statusUncertain: 'Uncertain',
      pointsSuffix: 'pts',
      qualitativeLabel: 'Tracked',
      shareOfScore: 'of factor weight',
      reconciliationTitle: 'Score calculation breakdown',
      factorSubtotal: 'Factor subtotal',
      finalTotal: 'Final risk score',
      detectedWarningsTitle: 'Detected warning signs',
      noDetectedWarnings: 'No specific scam warning signs matched inside the submitted content.',
      uncertainInfoTitle: 'Uncertain / unverified information',
      bandLow: 'LOW (0–33)',
      bandMedium: 'MEDIUM (34–67)',
      bandHigh: 'HIGH (68–100)',
      showBreakdown: 'Show breakdown',
      hideBreakdown: 'Hide breakdown',
      highlighterTitle: 'Suspicious Phrase Highlighter',
      highlighterSubtitle: 'Click any highlighted phrase inside your original message to see why it may be suspicious.',
      highlightHighRisk: 'High-risk indicator',
      highlightUrgency: 'Urgency / pressure',
      highlightSensitive: 'Sensitive info request',
      clickPhraseHint: 'Select a highlighted phrase above or from the list below to inspect its explanation.',
      selectedPhraseTitle: 'Selected phrase explanation',
      detectedPhrasesListTitle: 'Detected phrases & explanations',
      noPhrasesDetected: 'No suspicious phrases were highlighted in this message. Keep in mind that text alone cannot verify the sender.',
      contextCautionNote: 'A single highlighted phrase does not automatically make a message fraudulent. Always evaluate the surrounding context and verify independently.',
      originalMessageLabel: 'Original message (preserved verbatim)',
      clearSelection: 'Clear selection',
    },
    scanner: {
      title: 'Screenshot Scanner',
      subtitle: 'Upload a screenshot of a suspicious message. Text is extracted for review before analysis — links are never opened.',
      dropPrompt: 'Drag and drop a screenshot here, or click to select',
      supportedFormats: 'PNG, JPG, or JPEG · Max 5 MB',
      extracting: 'Extracting text from image...',
      extractingLocal: 'Running local Tesseract OCR in browser...',
      extractedText: 'Extracted text (editable)',
      extractedHint: 'Review or edit OCR text before analyzing.',
      analyzeExtracted: 'Analyze Extracted Text',
      clearUpload: 'Clear Upload',
      safetyNotice: 'Extracted URLs are treated as plain untrusted text and are never visited or executed.',
    },
    context: {
      title: 'Payment Context Risk Assessment',
      subtitle: 'Evaluate the full situation around a payment — who is asking, why, how urgently, and through which channel.',
      amount: 'Payment amount (INR)',
      recipientType: 'Recipient type',
      purpose: 'Payment purpose',
      source: 'Request source',
      isKnown: 'Do you personally know this recipient?',
      isUrgent: 'Is the payment marked urgent?',
      isPressured: 'Is someone pressuring you to pay right now?',
      involvesHook: 'Does it involve KYC, refund, prize, or verification?',
      asksPinQr: 'Asked to enter UPI PIN or scan QR to receive money?',
      asksRemoteApp: 'Asked to install an unknown or screen-sharing app?',
      notes: 'Additional message or notes (optional)',
      notesPlaceholder: 'Describe what the caller or sender told you...',
      assessBtn: 'Assess Payment Risk',
      verifyDisclaimer: 'UPI Sentinel evaluates contextual risk factors only and cannot verify real bank accounts or UPI IDs.',
      yes: 'Yes',
      no: 'No',
    },
    emotions: {
      title: 'Emotional Manipulation Detector',
      subtitle: 'Uncover psychological pressure tactics designed to rush your payment decision.',
      inputLabel: 'Message or call transcript',
      detectBtn: 'Detect Manipulation Tactics',
      tryExample: 'Load Sample Threat',
      categories: {
        Fear: 'Fear manipulation',
        Urgency: 'Urgency manipulation',
        Reward: 'Reward manipulation',
        Authority: 'Authority impersonation',
        Trust: 'Trust exploitation',
        Threat: 'Threat-based manipulation',
      },
    },
    explainer: {
      title: 'Scam Pattern Explainer',
      subtitle: 'Learn how common digital payment scams operate, their warning signs, and how to stop them early.',
      howItWorks: 'How the scam works',
      warningSigns: 'Warning signs',
      prevention: 'Prevention tips',
      quizTitle: 'Identify the Scam Quiz',
      quizSubtitle: 'Practice recognizing real-world manipulation patterns.',
      checkAnswer: 'Check Answer',
      nextQuestion: 'Next Question',
    },
    circle: {
      title: 'Trusted Circle',
      subtitle: 'Get a calm second opinion from a trusted contact before sending money.',
      simulatedNotice:
        'Hackathon prototype: notifications are simulated in-app records only. No real SMS, WhatsApp, or email messages are sent.',
      addContactTitle: 'Add a trusted contact',
      name: 'Contact name',
      email: 'Contact email',
      relationship: 'Relationship',
      addBtn: 'Add Contact',
      requestTitle: 'Request a second opinion',
      selectContact: 'Choose trusted contact',
      selectScan: 'Choose saved scan',
      consentLabel: 'I consent to sharing this scan summary and message text in a simulated review request.',
      noteLabel: 'Optional context note',
      sendRequestBtn: 'Create Review Request',
      reviewsTitle: 'Review Requests (Simulated In-App)',
      simulateResponse: 'Simulate contact response',
      looksSuspicious: 'Looks suspicious',
      needsVerification: 'Needs more verification',
      unableDetermine: 'Unable to determine',
      pending: 'Pending',
      responded: 'Responded',
      emptyContacts: 'Add a trusted friend or family member to start.',
      emptyReviews: 'No review requests yet. Select a contact and scan above.',
    },
    learning: {
      title: 'Scam Learning Centre',
      subtitle: 'Complete 10 interactive fictional scenarios in English, Tamil, or Hindi to build payment instincts.',
      completedLabel: 'Completed',
      accuracyLabel: 'Correct',
      pointsLabel: 'Total Points',
      submitAnswer: 'Submit Answer',
      correct: 'Correct answer',
      incorrect: 'Not quite right',
      keyTakeaways: 'Key takeaways',
      signInProgress: 'Sign in or use Demo Mode to save your learning progress and points.',
    },
    history: {
      title: 'Scan History',
      subtitle: 'Search, inspect, and manage your saved analysis records.',
      searchPlaceholder: 'Search by title, message, or summary...',
      allRisks: 'All risk levels',
      allTypes: 'All scan types',
      clearAll: 'Clear All',
      confirmClear: 'Confirm Clear',
      cancel: 'Cancel',
      deleteBtn: 'Delete',
      viewDetails: 'View',
      close: 'Close',
      empty: 'No matching scan records found.',
      dateCol: 'Date & Time',
      typeCol: 'Type',
      summaryCol: 'Title / Summary',
      scoreCol: 'Score',
      levelCol: 'Risk',
      actionsCol: 'Actions',
    },
    profile: {
      title: 'Profile & Privacy Settings',
      subtitle: 'Manage your account preferences, language settings, and data controls.',
      accountInfo: 'Account Details',
      fullName: 'Full name',
      email: 'Email address',
      preferredLanguage: 'Preferred language',
      saveBtn: 'Save Changes',
      saved: 'Preferences saved.',
      privacyTitle: 'Privacy & Data Controls',
      autoSaveLabel: 'Save scans automatically when analyzing',
      consentDefaultLabel: 'Require explicit consent prompt before Trusted Circle sharing',
      neverCollectedTitle: 'Data never collected',
      neverCollectedDesc: 'UPI Sentinel never asks for, transmits, or stores your UPI PIN, OTP, CVV, netbanking password, or bank login credentials.',
      retentionTitle: 'Storage & retention',
      retentionDesc: 'Saved scans, contacts, and learning records are stored securely in the local SQLite database linked strictly to your account. You may delete individual scans or clear all history at any time.',
      signOutBtn: 'Sign Out',
    },
    common: {
      loading: 'Loading...',
      error: 'Something went wrong. Please try again.',
      save: 'Save',
      cancel: 'Cancel',
      remove: 'Remove',
      signInPrompt: 'Sign in or enter Demo Mode to access your saved records.',
    },
  },
  ta: {
    brand: 'UPI Sentinel',
    tagline: 'பணம் செலுத்தும் முன் சிந்தியுங்கள். பாதுகாப்பாக இருங்கள்.',
    nav: {
      home: 'முகப்பு',
      howItWorks: 'செயல்பாடு',
      features: 'அம்சங்கள்',
      safety: 'பாதுகாப்பு',
      dashboard: 'டாஷ்போர்டு',
      analyzer: 'செய்தி பகுப்பாய்வு',
      scanner: 'ஸ்கிரீன்ஷாட் ஸ்கேனர்',
      context: 'கட்டண சூழ்நிலை',
      emotions: 'உணர்ச்சி கண்டறிதல்',
      explainer: 'மோசடி விளக்கம்',
      circle: 'நம்பக வட்டம்',
      learning: 'கற்றல் மையம்',
      history: 'ஸ்கேன் வரலாறு',
      profile: 'சுயவிவரம்',
      privacy: 'தனியுரிமை & பாதுகாப்பு',
      signIn: 'உள்நுழைக',
      signOut: 'வெளியேறு',
      demoMode: 'டெமோ முறை',
    },
    landing: {
      heroTitle: 'பணம் செலுத்தும் முன் சிந்தியுங்கள். பாதுகாப்பாக இருங்கள்.',
      heroSubtitle:
        'உங்கள் புத்திசாலித்தனமான கட்டணப் பாதுகாப்பு துணை. சந்தேகத்திற்குரிய கட்டணக் கோரிக்கைகளைக் கண்டறிந்து, AI உதவியுடன் பாதுகாப்பான முடிவுகளை எடுங்கள்.',
      ctaScan: 'சந்தேக செய்தியை ஸ்கேன் செய்க',
      ctaExplore: 'எப்படி செயல்படுகிறது',
      tryDemo: 'டெமோ முறையைத் திறக்கவும்',
      featuresTitle: 'பணம் கணக்கை விட்டு வெளியேறும் முன்பே முழுப் பாதுகாப்பு',
      featuresSubtitle:
        'UPI ஐடியை மட்டும் பார்க்காமல், செய்தியின் உரை, ஸ்கிரீன்ஷாட், உளவியல் அழுத்தம் மற்றும் கட்டணச் சூழ்நிலையை ஒன்றாகப் பகுப்பாய்வு செய்கிறது.',
      howTitle: 'UPI Sentinel உங்களுக்கு எவ்வாறு உதவுகிறது',
      disclaimerTitle: 'வெளிப்படையான ஆபத்து மதிப்பீடு — தவறான உத்தரவாதம் இல்லை',
      disclaimerText:
        'ஆபத்து மதிப்பெண்கள் பாதுகாப்பான முடிவெடுக்க உதவும் கணிப்புகள் மட்டுமே. அவை எந்த வங்கிக் கணக்கையும் உறுதிப்படுத்தவோ பாதுகாப்புக்கு உத்தரவாதம் அளிக்கவோ முடியாது. UPI PIN, OTP அல்லது வங்கி கடவுச்சொல் ஒருபோதும் கேட்கப்படாது.',
      featureList: [
        {
          title: 'AI மோசடி கண்டறிதல்',
          desc: 'தமிழ், ஆங்கிலம், இந்தியில் KYC ஏமாற்றம், OTP திருட்டு, போலி ரீபண்ட் மற்றும் QR பொறிகளைக் கண்டறிகிறது.',
        },
        {
          title: 'கட்டண சூழ்நிலை மதிப்பீடு',
          desc: 'பெறுநர் அறிமுகம், தொகை, காரணம் மற்றும் அவசர அழுத்தத்தை ஆராய்ந்து ஆபத்தைக் கணக்கிடுகிறது.',
        },
        {
          title: 'உணர்ச்சி தூண்டல் கண்டறிதல்',
          desc: 'பயம், அவசரம், பரிசு ஆசை, அதிகாரி ஆள்மாறாட்டம் மற்றும் மிரட்டல் உத்திகளைத் தெளிவுபடுத்துகிறது.',
        },
        {
          title: 'பன்மொழி பாதுகாப்பு உதவி',
          desc: 'முழு இணையதளத்தையும் தமிழ், ஆங்கிலம், இந்தியில் மாற்றலாம்; வேறு மொழியில் விளக்கமும் பெறலாம்.',
        },
        {
          title: 'நம்பக வட்ட பாதுகாப்பு',
          desc: 'பணம் அனுப்பும் முன் உங்கள் அனுமதியுடன் நம்பகமான குடும்ப உறுப்பினர் அல்லது நண்பரிடம் கருத்து கேட்கலாம்.',
        },
      ],
      steps: [
        { num: '01', title: 'செய்தி, ஸ்கிரீன்ஷாட் அல்லது சூழ்நிலையை உள்ளிடவும்', desc: 'SMS, WhatsApp, மின்னஞ்சல் அல்லது படத்தை பதிவேற்றவும்.' },
        { num: '02', title: 'அறிகுறிகள் மற்றும் ஆபத்து மதிப்பெண்ணை பார்க்கவும்', desc: 'எடையுள்ள விதிகள் மற்றும் உளவியல் பகுப்பாய்வைப் பெறுங்கள்.' },
        { num: '03', title: 'அதிகாரப்பூர்வ வழியில் சரிபார்க்கவும்', desc: 'தமிழ், ஆங்கிலம் அல்லது இந்தியில் பாதுகாப்பு ஆலோசனைகளைப் படியுங்கள்.' },
      ],
      benefitsTitle: 'தினசரி டிஜிட்டல் கட்டணங்களில் நம்பிக்கை',
      benefits: [
        { title: 'மொழி மாறினாலும் ஒரே மதிப்பெண்', desc: 'விளக்க மொழி எதுவானாலும் ஆபத்து மதிப்பெண் மாறாமல் இருக்கும்.' },
        { title: 'தனியுரிமை பாதுகாப்பு', desc: 'கடவுச்சொற்கள் பாதுகாப்பாக ஹாஷ் செய்யப்படுகின்றன; OTP/PIN சேமிக்கப்படுவதில்லை.' },
        { title: 'AI இல்லாமலும் செயல்படும்', desc: 'நேரடி AI கிடைக்காவிட்டால் விதி-அடிப்படை இயந்திரம் வெளிப்படையாக செயல்படும்.' },
      ],
      footerCopy: 'UPI Sentinel — டிஜிட்டல் கட்டண பாதுகாப்பு தளம். இருமுறை சிந்தியுங்கள். ஒருமுறை செலுத்துங்கள்.',
    },
    auth: {
      loginTitle: 'மீண்டும் வருக!',
      registerTitle: 'உங்கள் கணக்கை உருவாக்கவும்',
      loginSubtitle: 'உங்கள் டிஜிட்டல் கட்டணப் பாதுகாப்பு இங்கே தொடங்குகிறது.',
      registerSubtitle: 'ஸ்கேன் வரலாறு, நம்பக தொடர்புகள் மற்றும் கற்றல் முன்னேற்றத்தைச் சேமிக்க கணக்கைத் தொடங்குங்கள்.',
      fullName: 'முழுப் பெயர்',
      fullNamePlaceholder: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
      email: 'மின்னஞ்சல் முகவரி',
      emailPlaceholder: 'you@example.com',
      password: 'கடவுச்சொல்',
      passwordPlaceholder: 'குறைந்தது 8 எழுத்துகள்',
      confirmPassword: 'கடவுச்சொல்லை உறுதி செய்க',
      confirmPasswordPlaceholder: 'கடவுச்சொல்லை மீண்டும் உள்ளிடவும்',
      showPassword: 'கடவுச்சொல்லைக் காட்டு',
      hidePassword: 'கடவுச்சொல்லை மறை',
      rememberMe: 'என்னை நினைவில் கொள்க',
      rememberMeHint: 'இந்த உலாவி தாவலில் அமர்வு காலத்தை 30 நாட்களுக்கு நீட்டிக்கும்.',
      forgotPassword: 'கடவுச்சொல் மறந்துவிட்டதா?',
      forgotTitle: 'கடவுச்சொல்லை மீட்டமைக்க',
      forgotSubtitle: 'உங்கள் கணக்குடன் இணைக்கப்பட்ட மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      sendResetBtn: 'மீட்டமைப்பு தகவலைக் கோரு',
      backToLogin: 'உள்நுழைவுக்குத் திரும்பு',
      forgotHonestBadge: 'மாதிரி அறிவிப்பு',
      loginBtn: 'உள்நுழைக',
      registerBtn: 'கணக்கை உருவாக்குக',
      loggingIn: 'உள்நுழைகிறது...',
      creatingAccount: 'கணக்கு உருவாக்கப்படுகிறது...',
      orDivider: 'அல்லது',
      demoBtn: 'விருந்தினராக / டெமோ முறையில் தொடர்க',
      demoNote: 'டெமோ முறையில் பதிவு செய்யாமலேயே கற்பனை மாதிரித் தரவைப் பார்க்கலாம்.',
      switchToRegister: 'UPI Sentinel-க்கு புதியவரா?',
      switchToRegisterLink: 'கணக்கை உருவாக்குக',
      switchToLogin: 'ஏற்கனவே கணக்கு உள்ளதா?',
      switchToLoginLink: 'உள்நுழையவும்',
      termsPrefix: 'நான்',
      termsLink: 'பயன்பாட்டு விதிமுறைகள்',
      termsAnd: 'மற்றும்',
      privacyLink: 'தனியுரிமைக் கொள்கையை',
      termsModalTitle: 'பயன்பாட்டு விதிமுறைகள் & தனியுரிமைக் கொள்கை',
      termsSummary:
        'டிஜிட்டல் கட்டணம் செலுத்தும் முன் சிந்திக்க உதவும் தானியங்கி ஆபத்து மதிப்பீடுகளை UPI Sentinel வழங்குகிறது. இவை உண்மையான வங்கிக் கணக்குகளைச் சரிபார்க்கவோ உத்தரவாதம் அளிக்கவோ முடியாது.',
      privacySummary:
        'உங்கள் கடவுச்சொல் உப்புச் சேர்த்த பாதுகாப்பான ஹாஷ் (scrypt) முறையில் சேமிக்கப்படுகிறது. ஸ்கேன் வரலாறு மற்றும் தொடர்புகள் உங்கள் கணக்குக்கு மட்டுமே தனித்து வைக்கப்படுகின்றன. UPI PIN, OTP அல்லது வங்கி கடவுச்சொல் ஒருபோதும் கேட்கப்படாது.',
      closeBtn: 'மூடு',
      protectedNotice: 'உங்கள் தனிப்பட்ட டாஷ்போர்டைப் பார்க்க உள்நுழையவும் அல்லது டெமோ முறையைத் திறக்கவும்.',
      nameRequired: 'உங்கள் முழுப் பெயரை உள்ளிடவும் (குறைந்தது 2 எழுத்துகள்).',
      emailRequired: 'மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      emailInvalid: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      passwordRequired: 'கடவுச்சொல்லை உள்ளிடவும்.',
      passwordMinLength: 'கடவுச்சொல் குறைந்தது 8 எழுத்துகள் இருக்க வேண்டும்.',
      passwordMismatch: 'கடவுச்சொற்கள் பொருந்தவில்லை.',
      termsRequired: 'தொடர்வதற்கு விதிமுறைகள் மற்றும் தனியுரிமைக் கொள்கைக்கு சம்மதிக்கவும்.',
      loginSuccess: 'மீண்டும் வருக! வெற்றிகரமாக உள்நுழைந்துள்ளீர்கள்.',
      registerSuccess: 'கணக்கு உருவாக்கப்பட்டது! டாஷ்போர்டுக்குச் செல்கிறது.',
      logoutSuccess: 'பாதுகாப்பாக வெளியேறிவிட்டீர்கள்.',
      demoSuccess: 'கற்பனை மாதிரித் தரவுடன் டெமோ முறை திறக்கப்பட்டது.',
      securityPoints: [
        'scrypt முறையில் பாதுகாப்பான கடவுச்சொல் ஹாஷிங் — எளிய உரையாக சேமிக்கப்படாது.',
        'உங்கள் கணக்கு பதிவுகள் பிற பயனர்களிடமிருந்து முழுமையாகப் பாதுகாக்கப்படுகின்றன.',
        'UPI PIN, OTP, CVV அல்லது வங்கி கடவுச்சொல் ஒருபோதும் கேட்கப்படாது.',
      ],
      shieldCaptionTitle: 'தெளிவான கணக்கு அளவிலான பாதுகாப்பு',
      shieldCaptionDesc:
        'உங்கள் ஸ்கேன் வரலாறு, நம்பக வட்ட மறுஆய்வுகள் மற்றும் கற்றல் முன்னேற்றத்தைத் தனிப்பட்ட முறையில் நிர்வகிக்கவும்.',
      backHome: 'முகப்புக்குத் திரும்பு',
    },
    dashboard: {
      title: 'பாதுகாப்பு டாஷ்போர்டு',
      subtitle: 'பகுப்பாய்வு செய்த செய்திகள், பொதுவான மோசடி உத்திகள் மற்றும் தினசரி உதவிக்குறிப்பு.',
      demoNotice: 'டெமோ முறை — கற்பனை மாதிரித் தரவு காட்டப்படுகிறது.',
      totalAnalyzed: 'பகுப்பாய்வு செய்தவை',
      highRisk: 'அதிக ஆபத்து',
      mediumRisk: 'நடுத்தர ஆபத்து',
      lowRisk: 'குறைந்த ஆபத்து',
      quickActions: 'விரைவு செயல்கள்',
      actionMessage: 'செய்தி பகுப்பாய்வு',
      actionScreenshot: 'ஸ்கிரீன்ஷாட் ஸ்கேன்',
      actionContext: 'கட்டண சூழ்நிலை',
      actionLearn: 'மோசடிகளைப் பற்றி அறிக',
      riskDistribution: 'ஆபத்து பகிர்வு',
      commonPatterns: 'பொதுவான சந்தேக முறைகள்',
      dailyTip: 'தினசரி பாதுகாப்பு குறிப்பு',
      recentScans: 'சமீபத்திய ஸ்கேன்கள்',
      noScansYet: 'இன்னும் ஸ்கேன்கள் சேமிக்கப்படவில்லை.',
      viewAll: 'அனைத்து வரலாறு',
      checklist: {
        title: 'பணம் செலுத்தும் முன் – பாதுகாப்பு சரிபார்ப்புப் பட்டியல்',
        subtitle: 'UPI கட்டணம் செலுத்தும் முன் இந்த 7 கேள்விகளுக்குப் பதிலளிக்கவும். PIN, OTP அல்லது கடவுச்சொல் ஒருபோதும் கேட்கப்படாது.',
        progressLabel: 'பதிலளித்தவை',
        resetBtn: 'மீட்டமை',
        yes: 'ஆம்',
        no: 'இல்லை',
        notSure: 'உறுதியில்லை',
        riskTag: 'ஆபத்து அறிகுறி',
        cautionTag: 'சரிபார்ப்பு தேவை',
        safeTag: 'பாதுகாப்பான பதில்',
        reminderTitle: 'முக்கிய UPI பாதுகாப்பு நினைவூட்டல்',
        reminderText: 'பணம் பெறுவதற்கு பொதுவாக UPI PIN உள்ளிடத் தேவையில்லை. UPI Sentinel உங்கள் உண்மையான UPI PIN, OTP அல்லது வங்கி கடவுச்சொல்லை ஒருபோதும் கேட்பதில்லை.',
        completePrompt: 'உங்கள் தனிப்பட்ட பாதுகாப்பு சுருக்கத்தைப் பார்க்க 7 கேள்விகளுக்கும் பதிலளிக்கவும்.',
        summaryTitle: 'கட்டணத்திற்கு முந்தைய பாதுகாப்பு சுருக்கம்',
        riskyCount: 'ஆபத்தான பதில்கள்',
        unsureCount: 'உறுதியில்லாதவை',
        safeCount: 'பாதுகாப்பான பதில்கள்',
        flaggedTitle: 'ஆபத்தைக் குறிக்கும் பதில்கள்',
        noFlagsNote: 'அதிக ஆபத்து பதில்கள் எதுவும் இல்லை. இருப்பினும் பணம் அனுப்பும் முன் செயலியில் பெயர் மற்றும் தொகையைச் சரிபார்க்கவும்.',
        recVerifyFirst: 'முதலில் சரிபார்க்கவும்',
        recVerifyFirstDesc: 'இந்தக் கட்டணத்தை நிறுத்துங்கள். பல ஆபத்து அறிகுறிகள் அல்லது ரகசிய தகவல் கோரிக்கை கண்டறியப்பட்டது. அதிகாரப்பூர்வ வழியில் முதலில் உறுதிப்படுத்தவும்.',
        recBeCautious: 'கவனமாக இருங்கள்',
        recBeCautiousDesc: 'சில விவரங்கள் உறுதியில்லை அல்லது ஆபத்தானவை. பணம் அனுப்பும் முன் வேறு அதிகாரப்பூர்வ வழியில் சரிபார்க்கவும்.',
        recReviewBeforePaying: 'செலுத்தும் முன் மதிப்பாய்வு செய்க',
        recReviewBeforePayingDesc: 'குறைந்த எச்சரிக்கை அறிகுறிகளே உள்ளன; இருப்பினும் இது பாதுகாப்பு உத்தரவாதம் அல்ல. பெயர் மற்றும் தொகையை மீண்டும் சரிபார்க்கவும்.',
        questions: [
          {
            id: 'know_recipient',
            text: 'பெறுநரை எனக்கு நேரில் தெரியுமா?',
            riskExplanation: 'தெரியாதவருக்கு பணம் அனுப்புவது மோசடி மற்றும் தவறான பரிமாற்ற அபாயத்தை அதிகரிக்கும்.',
            unsureExplanation: 'கணக்கின் உண்மையான உரிமையாளரை உறுதிப்படுத்தவும்.',
          },
          {
            id: 'verified_source',
            text: 'வேறு அதிகாரப்பூர்வ வழியில் பெறுநரைச் சரிபார்த்தேனா?',
            riskExplanation: 'அழைப்பு எண்களும் சுயவிவரங்களும் போலியாக இருக்கலாம்—தனியான அதிகாரப்பூர்வ வழியில் உறுதிப்படுத்தவும்.',
            unsureExplanation: 'ஏற்கனவே தெரிந்த நம்பகமான எண்ணில் தொடர்பு கொண்டு சரிபார்க்கவும்.',
          },
          {
            id: 'understand_reason',
            text: 'நான் ஏன் இந்தப் பணத்தைச் செலுத்துகிறேன் என்பது புரிகிறதா?',
            riskExplanation: 'காரணம் அல்லது தொகை தெளிவில்லாமல் இருக்கும்போது கட்டணத்தை அனுமதிக்க வேண்டாம்.',
            unsureExplanation: 'UPI செயலியைத் திறக்கும் முன் சரியான காரணத்தை உறுதிப்படுத்தவும்.',
          },
          {
            id: 'pressured',
            text: 'யாராவது உடனடியாக பணம் செலுத்த அழுத்தம் தருகிறார்களா?',
            riskExplanation: 'அவசர காலக்கெடு மற்றும் மிரட்டல் ஆகியவை சரிபார்ப்பதைத் தடுக்கப் பயன்படுத்தப்படுகின்றன.',
            unsureExplanation: 'சிறிது நேரம் நிறுத்துங்கள்; உண்மையான கட்டணங்கள் சரிபார்ப்பிற்காகக் காத்திருக்கும்.',
          },
          {
            id: 'asked_secret',
            text: 'எனது OTP, UPI PIN அல்லது கடவுச்சொல்லைப் பகிரக் கேட்கிறார்களா?',
            riskExplanation: 'உண்மையான வங்கிகள் ஒருபோதும் OTP, UPI PIN அல்லது கடவுச்சொல்லைக் கேட்பதில்லை. பகிர வேண்டாம்.',
            unsureExplanation: 'ரகசிய தகவல் கேட்கப்படுகிறதா என சந்தேகம் இருந்தால் நிறுத்திவிட்டு அதிகாரப்பூர்வமாகச் சரிபார்க்கவும்.',
          },
          {
            id: 'trusted_qr',
            text: 'நம்பகமான இடத்திலிருந்து வந்த QR குறியீட்டை ஸ்கேன் செய்கிறேனா?',
            riskExplanation: 'தெரியாத QR குறியீட்டை ஸ்கேன் செய்தால் பணம் வெளியேறும்; பணம் பெற QR தேவையில்லை.',
            unsureExplanation: 'SMS அல்லது WhatsApp வழியே வந்த QR குறியீடுகளைத் தவிர்க்கவும்.',
          },
          {
            id: 'verified_claim',
            text: 'ரீபண்ட், பரிசு அல்லது KYC கோரிக்கையைத் தனியாகச் சரிபார்த்தேனா?',
            riskExplanation: 'போலி ரீபண்ட், பரிசு மற்றும் KYC செய்திகள் முக்கிய UPI மோசடி வழிகளாகும்.',
            unsureExplanation: 'அதிகாரப்பூர்வ வங்கி அல்லது வணிக செயலியில் நேரடியாகச் சரிபார்க்கவும்.',
          },
        ],
      },
    },
    analyzer: {
      title: 'AI மோசடி செய்தி பகுப்பாய்வி',
      subtitle: 'SMS, WhatsApp அல்லது கட்டண கோரிக்கையை ஒட்டி எச்சரிக்கை அறிகுறிகளைக் கண்டறியுங்கள்.',
      inputLabel: 'சந்தேகத்திற்குரிய செய்தி',
      inputPlaceholder: 'செய்தியை இங்கே ஒட்டவும் (தமிழ், ஆங்கிலம், இந்தி)...',
      inputLang: 'உள்ளீட்டு மொழி',
      explainLang: 'விளக்க மொழி',
      analyzeBtn: 'பகுப்பாய்வு செய்க',
      analyzing: 'பகுப்பாய்வு செய்கிறது...',
      clearBtn: 'அழி',
      examplesTitle: 'ஒரு கிளிக் கற்பனை மாதிரி செய்திகள்',
      fictionalTag: 'கற்பனை டெமோ எடுத்துக்காட்டுகள்',
      scamExamples: 'மோசடி எடுத்துக்காட்டுகள் (10)',
      legitExamples: 'உண்மையான எடுத்துக்காட்டுகள் (5)',
      saveHistoryBtn: 'வரலாற்றில் சேமி',
      savedMsg: 'ஸ்கேன் வரலாற்றில் சேமிக்கப்பட்டது.',
      signInToSave: 'சேமிக்க உள்நுழையவும் அல்லது டெமோ முறையைத் திறக்கவும்.',
      autoDetect: 'தானியங்கி',
    },
    result: {
      scoreLabel: 'மதிப்பிடப்பட்ட ஆபத்து மதிப்பெண்',
      confidence: 'நம்பகத்தன்மை',
      engineAi: 'Gemini AI + விதி இயந்திரம்',
      engineFallback: 'விதி-அடிப்படை மாற்று முறை',
      riskLow: 'குறைந்த ஆபத்து',
      riskMedium: 'நடுத்தர ஆபத்து',
      riskHigh: 'அதிக ஆபத்து',
      summary: 'சுருக்கம்',
      indicators: 'கண்டறியப்பட்ட அறிகுறிகள்',
      emotions: 'உணர்ச்சி தூண்டல் பகுப்பாய்வு',
      warningSigns: 'எச்சரிக்கை அறிகுறிகள்',
      recommendations: 'பாதுகாப்பு ஆலோசனைகள்',
      disclaimer: 'இது தானியங்கி மதிப்பீடு மட்டுமே; குறைந்த மதிப்பெண் பாதுகாப்புக்கான உத்தரவாதம் அல்ல.',
      detected: 'கண்டறியப்பட்டது',
      notDetected: 'கண்டறியப்படவில்லை',
      excerpt: 'தொடர்புடைய உரை',
      whySuspicious: 'ஏன் கவனம் தேவை',
      explainTitle: 'விளக்கக்கூடிய AI ஆபத்து மதிப்பெண்',
      explainSubtitle: '0–100 மதிப்பீட்டிற்கு ஒவ்வொரு காரணியும் எவ்வாறு பங்களித்தது என்பதற்கான வெளிப்படையான பகுப்பு.',
      whyScoreTitle: 'இந்த மதிப்பெண் வழங்கப்பட்ட காரணம்',
      factorBreakdownTitle: 'காரணி வாரியான பங்களிப்பு',
      statusDetected: 'கண்டறியப்பட்டது',
      statusNotDetected: 'கண்டறியப்படவில்லை',
      statusUncertain: 'உறுதியற்றது',
      pointsSuffix: 'புள்ளி',
      qualitativeLabel: 'கவனிக்கப்பட்டது',
      shareOfScore: 'காரணி எடையில்',
      reconciliationTitle: 'மதிப்பெண் கணக்கீட்டு சுருக்கம்',
      factorSubtotal: 'காரணிகள் கூட்டுத்தொகை',
      finalTotal: 'இறுதி ஆபத்து மதிப்பெண்',
      detectedWarningsTitle: 'கண்டறியப்பட்ட எச்சரிக்கை அறிகுறிகள்',
      noDetectedWarnings: 'உள்ளிட்ட உள்ளடக்கத்தில் குறிப்பிட்ட மோசடி அறிகுறிகள் பொருந்தவில்லை.',
      uncertainInfoTitle: 'உறுதிப்படுத்த முடியாத தகவல்கள்',
      bandLow: 'குறைவு (0–33)',
      bandMedium: 'நடுத்தரம் (34–67)',
      bandHigh: 'அதிகம் (68–100)',
      showBreakdown: 'பகுப்பைக் காட்டு',
      hideBreakdown: 'பகுப்பை மறை',
      highlighterTitle: 'சந்தேக சொற்றொடர் முன்னிலைப்படுத்தி',
      highlighterSubtitle: 'அதன் விளக்கத்தைப் பார்க்க மூலச் செய்தியில் முன்னிலைப்படுத்தப்பட்ட எந்தச் சொற்றொடரையும் கிளிக் செய்யவும்.',
      highlightHighRisk: 'அதிக ஆபத்து அறிகுறி',
      highlightUrgency: 'அவசரம் / அழுத்தம்',
      highlightSensitive: 'ரகசிய தகவல் கோரிக்கை',
      clickPhraseHint: 'விளக்கத்தைப் பார்க்க மேலுள்ள முன்னிலைப்படுத்தப்பட்ட சொற்றொடர் அல்லது கீழுள்ள பட்டியலைத் தேர்ந்தெடுக்கவும்.',
      selectedPhraseTitle: 'தேர்ந்தெடுக்கப்பட்ட சொற்றொடர் விளக்கம்',
      detectedPhrasesListTitle: 'கண்டறியப்பட்ட சொற்றொடர்கள் & விளக்கங்கள்',
      noPhrasesDetected: 'இந்த செய்தியில் சந்தேக சொற்றொடர்கள் எதுவும் முன்னிலைப்படுத்தப்படவில்லை. உரையால் மட்டும் அனுப்பியவரை உறுதிப்படுத்த முடியாது.',
      contextCautionNote: 'ஒரு சொற்றொடர் மட்டுமே முழுச் செய்தியையும் மோசடியாக உறுதிப்படுத்தாது. சுற்றியுள்ள சூழலை ஆராய்ந்து தனியாகச் சரிபார்க்கவும்.',
      originalMessageLabel: 'மூலச் செய்தி (மாற்றம் இன்றி)',
      clearSelection: 'தேர்வை நீக்கு',
    },
    scanner: {
      title: 'ஸ்கிரீன்ஷாட் ஸ்கேனர்',
      subtitle: 'சந்தேக செய்தியின் ஸ்கிரீன்ஷாட்டை பதிவேற்றி உரையைப் பிரித்தெடுத்து பகுப்பாய்வு செய்யுங்கள்.',
      dropPrompt: 'படத்தை இங்கே இழுத்து விடவும் அல்லது கிளிக் செய்யவும்',
      supportedFormats: 'PNG, JPG, JPEG · அதிகபட்சம் 5 MB',
      extracting: 'படத்திலிருந்து உரை பிரித்தெடுக்கப்படுகிறது...',
      extractingLocal: 'உலாவியில் Tesseract OCR இயங்குகிறது...',
      extractedText: 'பிரித்தெடுக்கப்பட்ட உரை (திருத்தலாம்)',
      extractedHint: 'பகுப்பாய்வுக்கு முன் உரையைச் சரிபார்க்கவும்.',
      analyzeExtracted: 'உரையைப் பகுப்பாய்வு செய்க',
      clearUpload: 'அகற்று',
      safetyNotice: 'படத்திலுள்ள இணைப்புகள் ஒருபோதும் திறக்கப்படாது.',
    },
    context: {
      title: 'கட்டண சூழ்நிலை ஆபத்து மதிப்பீடு',
      subtitle: 'பணம் அனுப்பும் முழு சூழ்நிலையையும் ஆராய்ந்து ஆபத்தைக் கணக்கிடுங்கள்.',
      amount: 'கட்டணத் தொகை (INR)',
      recipientType: 'பெறுநர் வகை',
      purpose: 'கட்டண நோக்கம்',
      source: 'கோரிக்கை வந்த வழி',
      isKnown: 'இப்பெறுநரை உங்களுக்கு நேரில் தெரியுமா?',
      isUrgent: 'இந்தக் கட்டணம் அவசரமா?',
      isPressured: 'யாராவது உடனடியாக பணம் அனுப்ப அழுத்தம் தருகிறார்களா?',
      involvesHook: 'KYC, ரீபண்ட், பரிசு அல்லது சரிபார்ப்பு தொடர்பானதா?',
      asksPinQr: 'பணம் பெற UPI PIN அல்லது QR ஸ்கேன் செய்யக் கேட்டார்களா?',
      asksRemoteApp: 'தெரியாத அல்லது ஸ்கிரீன்-ஷேர் ஆப் நிறுவக் கேட்டார்களா?',
      notes: 'கூடுதல் விவரங்கள் (விருப்பம்)',
      notesPlaceholder: 'அழைப்பாளர் கூறியதைச் சுருக்கமாக எழுதவும்...',
      assessBtn: 'ஆபத்தை மதிப்பிடுக',
      verifyDisclaimer: 'உண்மையான வங்கி கணக்கையோ UPI ஐடியையோ சரிபார்க்க முடியாது.',
      yes: 'ஆம்',
      no: 'இல்லை',
    },
    emotions: {
      title: 'உணர்ச்சி தூண்டல் கண்டறிதல்',
      subtitle: 'பணத்தை அவசரமாக அனுப்ப வைக்கும் உளவியல் அழுத்த உத்திகளைக் கண்டறியுங்கள்.',
      inputLabel: 'செய்தி அல்லது அழைப்பு உரை',
      detectBtn: 'உணர்ச்சி உத்திகளைக் கண்டறிக',
      tryExample: 'மாதிரி செய்தியை ஏற்றுக',
      categories: {
        Fear: 'பயம் தூண்டுதல்',
        Urgency: 'அவசர அழுத்தம்',
        Reward: 'பரிசு ஆசை',
        Authority: 'அதிகாரி ஆள்மாறாட்டம்',
        Trust: 'நம்பிக்கை சுரண்டல்',
        Threat: 'மிரட்டல் உத்தி',
      },
    },
    explainer: {
      title: 'மோசடி முறை விளக்கம்',
      subtitle: 'பொதுவான டிஜிட்டல் கட்டண மோசடிகள் எவ்வாறு செயல்படுகின்றன என்பதைத் தெரிந்துகொள்ளுங்கள்.',
      howItWorks: 'எப்படி செயல்படுகிறது',
      warningSigns: 'எச்சரிக்கை அறிகுறிகள்',
      prevention: 'தடுப்பு குறிப்புகள்',
      quizTitle: 'மோசடியை அடையாளம் காணும் வினாடி வினா',
      quizSubtitle: 'உண்மையான சூழ்நிலைகளைப் புரிந்து பயிற்சி பெறுங்கள்.',
      checkAnswer: 'பதிலைச் சரிபார்',
      nextQuestion: 'அடுத்த கேள்வி',
    },
    circle: {
      title: 'நம்பக வட்டம்',
      subtitle: 'பணம் அனுப்பும் முன் நம்பகமானவர்களிடம் இரண்டாவது கருத்தைப் பெறுங்கள்.',
      simulatedNotice:
        'ஹேக்கத்தான் மாதிரி: அறிவிப்புகள் செயலியில் மட்டுமே உருவகப்படுத்தப்படுகின்றன. உண்மையான SMS/மின்னஞ்சல் அனுப்பப்படாது.',
      addContactTitle: 'நம்பக தொடர்பைச் சேர்க்கவும்',
      name: 'பெயர்',
      email: 'மின்னஞ்சல்',
      relationship: 'உறவு',
      addBtn: 'சேர்',
      requestTitle: 'மறுஆய்வு கோரிக்கை உருவாக்கவும்',
      selectContact: 'தொடர்பைத் தேர்ந்தெடு',
      selectScan: 'ஸ்கேனைத் தேர்ந்தெடு',
      consentLabel: 'இந்த ஸ்கேன் விவரங்களை உருவகப்படுத்தப்பட்ட மறுஆய்வில் பகிர சம்மதிக்கிறேன்.',
      noteLabel: 'குறிப்பு (விருப்பம்)',
      sendRequestBtn: 'கோரிக்கை அனுப்புக',
      reviewsTitle: 'மறுஆய்வு கோரிக்கைகள் (உருவகப்படுத்தப்பட்டது)',
      simulateResponse: 'பதிலை உருவகப்படுத்து',
      looksSuspicious: 'சந்தேகமாக உள்ளது',
      needsVerification: 'மேலும் சரிபார்ப்பு தேவை',
      unableDetermine: 'தீர்மானிக்க முடியவில்லை',
      pending: 'நிலுவையில்',
      responded: 'பதிலளிக்கப்பட்டது',
      emptyContacts: 'தொடங்குவதற்கு ஒரு நம்பக தொடர்பைச் சேர்க்கவும்.',
      emptyReviews: 'இன்னும் கோரிக்கைகள் இல்லை.',
    },
    learning: {
      title: 'மோசடி கற்றல் மையம்',
      subtitle: '10 ஊடாடும் கற்பனை சூழ்நிலைகளை நிறைவு செய்து பாதுகாப்பு அறிவை வளர்த்துக்கொள்ளுங்கள்.',
      completedLabel: 'முடித்தவை',
      accuracyLabel: 'சரியானவை',
      pointsLabel: 'மொத்த புள்ளிகள்',
      submitAnswer: 'பதிலை சமர்ப்பி',
      correct: 'சரியான பதில்',
      incorrect: 'தவறான பதில்',
      keyTakeaways: 'முக்கிய குறிப்புகள்',
      signInProgress: 'புள்ளிகளைச் சேமிக்க உள்நுழையவும்.',
    },
    history: {
      title: 'ஸ்கேன் வரலாறு',
      subtitle: 'சேமிக்கப்பட்ட பகுப்பாய்வு பதிவுகளைத் தேடவும் நிர்வகிக்கவும்.',
      searchPlaceholder: 'தலைப்பு அல்லது செய்தியால் தேடுக...',
      allRisks: 'அனைத்து ஆபத்துகளும்',
      allTypes: 'அனைத்து வகைகளும்',
      clearAll: 'அனைத்தையும் அழி',
      confirmClear: 'உறுதிப்படுத்துக',
      cancel: 'ரத்து',
      deleteBtn: 'நீக்கு',
      viewDetails: 'பார்',
      close: 'மூடு',
      empty: 'பதிவுகள் எதுவும் இல்லை.',
      dateCol: 'தேதி',
      typeCol: 'வகை',
      summaryCol: 'தலைப்பு / சுருக்கம்',
      scoreCol: 'மதிப்பெண்',
      levelCol: 'நிலை',
      actionsCol: 'செயல்கள்',
    },
    profile: {
      title: 'சுயவிவரம் & தனியுரிமை',
      subtitle: 'உங்கள் கணக்கு, மொழி மற்றும் தரவு விருப்பங்களை நிர்வகிக்கவும்.',
      accountInfo: 'கணக்கு விவரங்கள்',
      fullName: 'முழுப் பெயர்',
      email: 'மின்னஞ்சல்',
      preferredLanguage: 'விருப்ப மொழி',
      saveBtn: 'சேமி',
      saved: 'மாற்றங்கள் சேமிக்கப்பட்டன.',
      privacyTitle: 'தனியுரிமை கட்டுப்பாடுகள்',
      autoSaveLabel: 'பகுப்பாய்வு செய்தவுடன் வரலாற்றில் சேமி',
      consentDefaultLabel: 'நம்பக வட்ட பகிர்வுக்கு எப்போதும் அனுமதி கேள்',
      neverCollectedTitle: 'ஒருபோதும் சேகரிக்கப்படாதவை',
      neverCollectedDesc: 'UPI PIN, OTP, CVV மற்றும் வங்கி கடவுச்சொற்களை ஒருபோதும் சேகரிப்பதில்லை.',
      retentionTitle: 'தரவு சேமிப்பு',
      retentionDesc: 'உங்கள் பதிவுகள் உங்கள் கணக்குடன் மட்டும் இணைக்கப்பட்டு உள்ளூர் SQLite தரவுத்தளத்தில் சேமிக்கப்படுகின்றன.',
      signOutBtn: 'வெளியேறு',
    },
    common: {
      loading: 'ஏற்றுகிறது...',
      error: 'பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.',
      save: 'சேமி',
      cancel: 'ரத்து',
      remove: 'நீக்கு',
      signInPrompt: 'உங்கள் பதிவுகளைப் பார்க்க உள்நுழையவும்.',
    },
  },
  hi: {
    brand: 'UPI Sentinel',
    tagline: 'भुगतान से पहले सोचें। सुरक्षित रहें।',
    nav: {
      home: 'होम',
      howItWorks: 'कैसे काम करता है',
      features: 'विशेषताएँ',
      safety: 'सुरक्षा',
      dashboard: 'डैशबोर्ड',
      analyzer: 'संदेश विश्लेषक',
      scanner: 'स्क्रीनशॉट स्कैनर',
      context: 'भुगतान संदर्भ',
      emotions: 'भावना डिटेक्टर',
      explainer: 'स्कैम गाइड',
      circle: 'ट्रस्टेड सर्कल',
      learning: 'लर्निंग सेंटर',
      history: 'स्कैन इतिहास',
      profile: 'प्रोफाइल',
      privacy: 'गोपनीयता व सुरक्षा',
      signIn: 'साइन इन',
      signOut: 'लॉग आउट',
      demoMode: 'डेमो मोड',
    },
    landing: {
      heroTitle: 'भुगतान से पहले सोचें। सुरक्षित रहें।',
      heroSubtitle:
        'आपका स्मार्ट डिजिटल भुगतान सुरक्षा साथी। संदिग्ध भुगतान अनुरोध पहचानें, डिजिटल धोखाधड़ी समझें और AI की मदद से सुरक्षित निर्णय लें।',
      ctaScan: 'संदिग्ध संदेश स्कैन करें',
      ctaExplore: 'जानें कैसे काम करता है',
      tryDemo: 'डेमो मोड देखें',
      featuresTitle: 'पैसे कटने से पहले संपूर्ण भुगतान सुरक्षा',
      featuresSubtitle:
        'केवल UPI आईडी जांचने के बजाय UPI Sentinel संदेश के शब्दों, स्क्रीनशॉट, भावनात्मक दबाव और भुगतान स्थिति का समग्र विश्लेषण करता है।',
      howTitle: 'UPI Sentinel आपको सुरक्षित निर्णय लेने में कैसे मदद करता है',
      disclaimerTitle: 'ईमानदार जोखिम अनुमान — झूठी गारंटी नहीं',
      disclaimerText:
        'जोखिम स्कोर केवल स्वचालित अनुमान हैं। ये किसी वास्तविक बैंक खाते की पुष्टि नहीं करते और न ही सुरक्षा की गारंटी देते हैं। UPI Sentinel कभी आपका यूपीआई पिन, ओटीपी या बैंकिंग पासवर्ड नहीं मांगता।',
      featureList: [
        { title: 'AI स्कैम पहचान', desc: 'अंग्रेजी, तमिल और हिंदी में केवाईसी जाल, ओटीपी चोरी, फर्जी रिफंड और QR धोखाधड़ी पकड़ता है।' },
        { title: 'भुगतान संदर्भ जोखिम मूल्यांकन', desc: 'प्राप्तकर्ता की पहचान, राशि, उद्देश्य, जल्दबाजी और दबाव के आधार पर जोखिम स्कोर देता है।' },
        { title: 'भावनात्मक हेरफेर पहचान', desc: 'डर, जल्दबाजी, लालच, अधिकारी बनकर डराना, भरोसा जीतना और धमकियों को उजागर करता है।' },
        { title: 'बहुभाषी सुरक्षा सहायता', desc: 'पूरा ऐप अंग्रेजी, तमिल और हिंदी में उपयोग करें और किसी भी भाषा के संदेश का मनचाही भाषा में विश्लेषण पाएं।' },
        { title: 'ट्रस्टेड सर्कल सुरक्षा', desc: 'सहमति के साथ संदिग्ध अनुरोध को परिवार या मित्र से दूसरी राय के लिए साझा करें।' },
      ],
      steps: [
        { num: '01', title: 'संदेश पेस्ट करें, स्क्रीनशॉट अपलोड करें या स्थिति बताएं', desc: 'SMS, WhatsApp, ईमेल या भुगतान विवरण दर्ज करें।' },
        { num: '02', title: 'चेतावनी संकेत और जोखिम स्कोर देखें', desc: 'पारदर्शी स्कोरिंग और भावनात्मक विश्लेषण प्राप्त करें।' },
        { num: '03', title: 'स्वतंत्र रूप से पुष्टि करें', desc: 'किसी भी भुगतान से पहले आधिकारिक ऐप या भरोसेमंद व्यक्ति से जांचें।' },
      ],
      benefitsTitle: 'हर डिजिटल भुगतान में आत्मविश्वास',
      benefits: [
        { title: 'हर भाषा में समान स्कोरिंग', desc: 'व्याख्या किसी भी भाषा में हो, जोखिम स्कोर समान रहता है।' },
        { title: 'गोपनीयता-प्रथम डिज़ाइन', desc: 'पासवर्ड सुरक्षित रूप से हैश होते हैं; पिन या ओटीपी कभी नहीं मांगे जाते।' },
        { title: 'AI न होने पर भी विश्वसनीय', desc: 'लाइव AI अनुपलब्ध होने पर नियम-आधारित इंजन स्पष्ट रूप से काम करता है।' },
      ],
      footerCopy: 'UPI Sentinel — डिजिटल भुगतान सुरक्षा प्लेटफॉर्म। दो बार सोचें। एक बार भुगतान करें।',
    },
    auth: {
      loginTitle: 'वापसी पर स्वागत है!',
      registerTitle: 'अपना खाता बनाएं',
      loginSubtitle: 'आपकी डिजिटल भुगतान सुरक्षा यहीं से शुरू होती है।',
      registerSubtitle: 'स्कैन इतिहास, भरोसेमंद संपर्कों और लर्निंग प्रगति को सहेजने के लिए अपना खाता बनाएं।',
      fullName: 'पूरा नाम',
      fullNamePlaceholder: 'अपना पूरा नाम दर्ज करें',
      email: 'ईमेल पता',
      emailPlaceholder: 'you@example.com',
      password: 'पासवर्ड',
      passwordPlaceholder: 'कम से कम 8 अक्षर',
      confirmPassword: 'पासवर्ड की पुष्टि करें',
      confirmPasswordPlaceholder: 'पासवर्ड दोबारा दर्ज करें',
      showPassword: 'पासवर्ड दिखाएं',
      hidePassword: 'पासवर्ड छिपाएं',
      rememberMe: 'मुझे याद रखें',
      rememberMeHint: 'इस ब्राउज़र टैब में सत्र अवधि को 30 दिनों तक बढ़ाता है।',
      forgotPassword: 'पासवर्ड भूल गए?',
      forgotTitle: 'अपना पासवर्ड रीसेट करें',
      forgotSubtitle: 'अपने खाते से जुड़ा ईमेल पता दर्ज करें।',
      sendResetBtn: 'रीसेट जानकारी मांगें',
      backToLogin: 'लॉगिन पर वापस जाएं',
      forgotHonestBadge: 'प्रोटोटाइप सूचना',
      loginBtn: 'लॉग इन',
      registerBtn: 'खाता बनाएं',
      loggingIn: 'साइन इन हो रहा है...',
      creatingAccount: 'खाता बनाया जा रहा है...',
      orDivider: 'या',
      demoBtn: 'अतिथि / डेमो मोड में जारी रखें',
      demoNote: 'डेमो मोड बिना पंजीकरण के काल्पनिक नमूना रिकॉर्ड दिखाता है।',
      switchToRegister: 'UPI Sentinel पर नए हैं?',
      switchToRegisterLink: 'खाता बनाएं',
      switchToLogin: 'पहले से खाता है?',
      switchToLoginLink: 'लॉग इन करें',
      termsPrefix: 'मैं',
      termsLink: 'उपयोग की शर्तों',
      termsAnd: 'और',
      privacyLink: 'गोपनीयता नीति',
      termsModalTitle: 'उपयोग की शर्तें व गोपनीयता नीति',
      termsSummary:
        'UPI Sentinel डिजिटल भुगतान से पहले सोचने में मदद करने हेतु स्वचालित जोखिम अनुमान प्रदान करता है। ये स्कोर वास्तविक बैंक खातों की पुष्टि नहीं करते और न ही सुरक्षा की गारंटी देते हैं।',
      privacySummary:
        'आपका पासवर्ड साल्टेड क्रिप्टोग्राफिक हैश (scrypt) के रूप में सुरक्षित सहेजा जाता है। स्कैन इतिहास और संपर्क केवल आपके खाते तक सीमित रहते हैं। UPI Sentinel कभी आपका यूपीआई पिन, ओटीपी या बैंकिंग पासवर्ड नहीं मांगता।',
      closeBtn: 'बंद करें',
      protectedNotice: 'अपने निजी डैशबोर्ड को देखने के लिए साइन इन करें या डेमो मोड खोलें।',
      nameRequired: 'कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।',
      emailRequired: 'कृपया अपना ईमेल पता दर्ज करें।',
      emailInvalid: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
      passwordRequired: 'कृपया अपना पासवर्ड दर्ज करें।',
      passwordMinLength: 'पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।',
      passwordMismatch: 'पासवर्ड मेल नहीं खाते।',
      termsRequired: 'आगे बढ़ने के लिए कृपया शर्तों और गोपनीयता नीति से सहमत हों।',
      loginSuccess: 'वापसी पर स्वागत है! सफलतापूर्वक साइन इन हो गया।',
      registerSuccess: 'खाता बन गया! आपके डैशबोर्ड पर भेजा जा रहा है।',
      logoutSuccess: 'आप सुरक्षित रूप से लॉग आउट हो गए हैं।',
      demoSuccess: 'काल्पनिक नमूना डेटा के साथ डेमो मोड खुला।',
      securityPoints: [
        'साल्टेड scrypt पासवर्ड हैशिंग — कभी सादे टेक्स्ट में नहीं सहेजा जाता।',
        'निजी रिकॉर्ड केवल आपके प्रमाणित खाते तक सीमित।',
        'कभी भी UPI PIN, OTP, CVV या बैंक पासवर्ड नहीं मांगा जाता।',
      ],
      shieldCaptionTitle: 'स्पष्टता के साथ खाता-स्तरीय सुरक्षा',
      shieldCaptionDesc:
        'अपना स्कैन इतिहास, ट्रस्टेड सर्कल समीक्षाएं और लर्निंग प्रगति सुरक्षित व व्यवस्थित रखें।',
      backHome: 'होम पर वापस जाएं',
    },
    dashboard: {
      title: 'सुरक्षा डैशबोर्ड',
      subtitle: 'विश्लेषित संदेश, सामान्य धोखाधड़ी पैटर्न और आज का सुरक्षा सुझाव देखें।',
      demoNotice: 'डेमो मोड — काल्पनिक नमूना डेटा दिखाया जा रहा है।',
      totalAnalyzed: 'विश्लेषित संदेश',
      highRisk: 'उच्च जोखिम',
      mediumRisk: 'मध्यम जोखिम',
      lowRisk: 'कम जोखिम',
      quickActions: 'त्वरित कार्य',
      actionMessage: 'संदेश जांचें',
      actionScreenshot: 'स्क्रीनशॉट स्कैन करें',
      actionContext: 'भुगतान स्थिति जांचें',
      actionLearn: 'स्कैम के बारे में जानें',
      riskDistribution: 'जोखिम वितरण',
      commonPatterns: 'सामान्य संदिग्ध पैटर्न',
      dailyTip: 'दैनिक सुरक्षा सुझाव',
      recentScans: 'हाल के स्कैन',
      noScansYet: 'अभी कोई स्कैन सहेजा नहीं गया है।',
      viewAll: 'पूरा इतिहास देखें',
      checklist: {
        title: 'भुगतान से पहले – सुरक्षा चेकलिस्ट',
        subtitle: 'किसी भी UPI भुगतान से पहले इन 7 सवालों के जवाब दें। आपका PIN, OTP या पासवर्ड कभी नहीं मांगा जाता।',
        progressLabel: 'उत्तर दिए गए',
        resetBtn: 'रीसेट करें',
        yes: 'हाँ',
        no: 'नहीं',
        notSure: 'निश्चित नहीं',
        riskTag: 'संभावित जोखिम',
        cautionTag: 'जांच आवश्यक',
        safeTag: 'सुरक्षित संकेत',
        reminderTitle: 'महत्वपूर्ण UPI सुरक्षा अनुस्मारक',
        reminderText: 'पैसे प्राप्त करने के लिए सामान्यतः UPI PIN दर्ज करने की आवश्यकता नहीं होती। UPI Sentinel कभी आपका वास्तविक UPI PIN, OTP या बैंकिंग पासवर्ड नहीं मांगता या सहेजता।',
        completePrompt: 'अपना प्री-पेमेंट सुरक्षा सारांश देखने के लिए सभी 7 प्रश्नों के उत्तर दें।',
        summaryTitle: 'भुगतान से पहले सुरक्षा सारांश',
        riskyCount: 'जोखिमपूर्ण उत्तर',
        unsureCount: 'अनिश्चित',
        safeCount: 'सुरक्षित उत्तर',
        flaggedTitle: 'संभावित जोखिम दिखाने वाले उत्तर',
        noFlagsNote: 'कोई उच्च-जोखिम वाला उत्तर नहीं चुना गया, फिर भी भुगतान से पहले ऐप में प्राप्तकर्ता का नाम और राशि अवश्य जांचें।',
        recVerifyFirst: 'पहले पुष्टि करें',
        recVerifyFirstDesc: 'इस भुगतान को रोक दें। कई जोखिम संकेत या संवेदनशील जानकारी की मांग पाई गई है। किसी आधिकारिक माध्यम या भरोसेमंद व्यक्ति से पहले जांच करें।',
        recBeCautious: 'सावधान रहें',
        recBeCautiousDesc: 'कुछ विवरण अनिश्चित या जोखिमपूर्ण हैं। पैसे भेजने से पहले किसी अलग आधिकारिक तरीके से पुष्टि करें।',
        recReviewBeforePaying: 'भुगतान से पहले समीक्षा करें',
        recReviewBeforePayingDesc: 'कम चेतावनी संकेत हैं, पर यह चेकलिस्ट सुरक्षा की गारंटी नहीं देती। ऐप में UPI नाम और राशि की दोबारा जांच करें।',
        questions: [
          {
            id: 'know_recipient',
            text: 'क्या मैं प्राप्तकर्ता को व्यक्तिगत रूप से जानता हूँ?',
            riskExplanation: 'अज्ञात व्यक्ति को भुगतान करने से धोखाधड़ी और गलत ट्रांसफर का जोखिम बढ़ जाता है।',
            unsureExplanation: 'पैसे भेजने से पहले पुष्टि करें कि खाता वास्तव में किसका है।',
          },
          {
            id: 'verified_source',
            text: 'क्या मैंने किसी स्वतंत्र स्रोत से प्राप्तकर्ता की पुष्टि की है?',
            riskExplanation: 'कॉलर आईडी, SMS और चैट प्रोफाइल फर्जी हो सकते हैं—अलग आधिकारिक माध्यम से जांचें।',
            unsureExplanation: 'किसी पहले से ज्ञात भरोसेमंद नंबर पर संपर्क कर पुष्टि करें।',
          },
          {
            id: 'understand_reason',
            text: 'क्या मैं समझता हूँ कि मैं यह भुगतान क्यों कर रहा हूँ?',
            riskExplanation: 'यदि उद्देश्य या राशि अस्पष्ट या अप्रत्याशित लगे तो भुगतान मंजूर न करें।',
            unsureExplanation: 'UPI ऐप खोलने से पहले सही कारण स्पष्ट कर लें।',
          },
          {
            id: 'pressured',
            text: 'क्या कोई मुझ पर तुरंत भुगतान करने का दबाव डाल रहा है?',
            riskExplanation: 'जल्दबाजी और धमकियां जांच रोकने के लिए इस्तेमाल की जाने वाली आम रणनीतियां हैं।',
            unsureExplanation: 'एक पल रुकें; असली भुगतान पुष्टि के लिए प्रतीक्षा कर सकते हैं।',
          },
          {
            id: 'asked_secret',
            text: 'क्या मुझसे OTP, UPI PIN या पासवर्ड साझा करने को कहा जा रहा है?',
            riskExplanation: 'असली बैंक और ग्राहक सेवा कभी आपका OTP, UPI PIN या पासवर्ड नहीं मांगते। साझा न करें।',
            unsureExplanation: 'यदि संदेह हो कि गोपनीय जानकारी मांगी जा रही है, तो रुकें और आधिकारिक जांच करें।',
          },
          {
            id: 'trusted_qr',
            text: 'क्या मैं किसी विश्वसनीय स्रोत से मिले QR कोड को स्कैन कर रहा हूँ?',
            riskExplanation: 'अविश्वसनीय QR कोड स्कैन करने से पैसे खाते से कटते हैं—पैसे पाने के लिए इसकी जरूरत नहीं होती।',
            unsureExplanation: 'SMS, WhatsApp या अजनबियों से मिले QR कोड स्कैन न करें।',
          },
          {
            id: 'verified_claim',
            text: 'क्या मैंने किसी रिफंड, इनाम या केवाईसी अनुरोध की स्वतंत्र पुष्टि की है?',
            riskExplanation: 'फर्जी रिफंड, इनाम और केवाईसी संदेश UPI धोखाधड़ी के प्रमुख कारण हैं।',
            unsureExplanation: 'सीधे अपने आधिकारिक बैंक या मर्चेंट ऐप में जाकर जांचें।',
          },
        ],
      },
    },
    analyzer: {
      title: 'AI स्कैम संदेश विश्लेषक',
      subtitle: 'चेतावनी संकेत और भावनात्मक दबाव जानने के लिए SMS, WhatsApp या भुगतान अनुरोध पेस्ट करें।',
      inputLabel: 'संदिग्ध संदेश या सूचना',
      inputPlaceholder: 'संदेश यहां पेस्ट करें (हिंदी, अंग्रेजी या तमिल)...',
      inputLang: 'इनपुट भाषा',
      explainLang: 'व्याख्या भाषा',
      analyzeBtn: 'विश्लेषण करें',
      analyzing: 'विश्लेषण हो रहा है...',
      clearBtn: 'साफ़ करें',
      examplesTitle: 'एक-क्लिक काल्पनिक उदाहरण',
      fictionalTag: 'काल्पनिक डेमो उदाहरण',
      scamExamples: 'स्कैम उदाहरण (10)',
      legitExamples: 'वैध उदाहरण (5)',
      saveHistoryBtn: 'इतिहास में सहेजें',
      savedMsg: 'स्कैन इतिहास में सहेजा गया।',
      signInToSave: 'सहेजने के लिए साइन इन करें या डेमो मोड खोलें।',
      autoDetect: 'स्वतः पहचान',
    },
    result: {
      scoreLabel: 'अनुमानित जोखिम स्कोर',
      confidence: 'विश्वसनीयता',
      engineAi: 'Gemini AI + नियम इंजन',
      engineFallback: 'नियम-आधारित फ़ॉलबैक मोड',
      riskLow: 'कम जोखिम',
      riskMedium: 'मध्यम जोखिम',
      riskHigh: 'उच्च जोखिम',
      summary: 'सारांश',
      indicators: 'पहचाने गए संकेत',
      emotions: 'भावनात्मक हेरफेर विश्लेषण',
      warningSigns: 'चेतावनी संकेत',
      recommendations: 'सुझाए गए सुरक्षित कदम',
      disclaimer: 'यह केवल स्वचालित अनुमान है; कम स्कोर सुरक्षा की गारंटी नहीं है।',
      detected: 'पाया गया',
      notDetected: 'नहीं पाया गया',
      excerpt: 'संबंधित अंश',
      whySuspicious: 'यह क्यों महत्वपूर्ण है',
      explainTitle: 'समझाने योग्य AI जोखिम स्कोर',
      explainSubtitle: '0–100 के अनुमान में प्रत्येक कारक का कितना योगदान है, इसका पारदर्शी विवरण।',
      whyScoreTitle: 'यह स्कोर क्यों दिया गया',
      factorBreakdownTitle: 'कारक-वार योगदान',
      statusDetected: 'पाया गया',
      statusNotDetected: 'नहीं पाया गया',
      statusUncertain: 'अनिश्चित',
      pointsSuffix: 'अंक',
      qualitativeLabel: 'ट्रैक किया गया',
      shareOfScore: 'कुल भार का',
      reconciliationTitle: 'स्कोर गणना विवरण',
      factorSubtotal: 'कारक उप-योग',
      finalTotal: 'अंतिम जोखिम स्कोर',
      detectedWarningsTitle: 'पाए गए चेतावनी संकेत',
      noDetectedWarnings: 'दर्ज की गई सामग्री में कोई विशिष्ट धोखाधड़ी संकेत नहीं मिला।',
      uncertainInfoTitle: 'अनिश्चित / असत्यापित जानकारी',
      bandLow: 'कम (0–33)',
      bandMedium: 'मध्यम (34–67)',
      bandHigh: 'उच्च (68–100)',
      showBreakdown: 'विवरण दिखाएं',
      hideBreakdown: 'विवरण छिपाएं',
      highlighterTitle: 'संदिग्ध वाक्यांश हाइलाइटर',
      highlighterSubtitle: 'यह जानने के लिए कि कोई वाक्यांश क्यों संदिग्ध हो सकता है, मूल संदेश में हाइलाइट किए गए हिस्से पर क्लिक करें।',
      highlightHighRisk: 'उच्च-जोखिम संकेत',
      highlightUrgency: 'जल्दबाजी / दबाव',
      highlightSensitive: 'संवेदनशील जानकारी अनुरोध',
      clickPhraseHint: 'व्याख्या देखने के लिए ऊपर किसी हाइलाइट किए गए वाक्यांश या नीचे दी गई सूची से चुनें।',
      selectedPhraseTitle: 'चयनित वाक्यांश की व्याख्या',
      detectedPhrasesListTitle: 'पहचाने गए वाक्यांश और व्याख्याएं',
      noPhrasesDetected: 'इस संदेश में कोई संदिग्ध वाक्यांश हाइलाइट नहीं किया गया है। ध्यान रखें कि केवल टेक्स्ट से प्रेषक की पुष्टि नहीं हो सकती।',
      contextCautionNote: 'केवल एक हाइलाइट किया गया वाक्यांश पूरे संदेश को अपने-आप धोखाधड़ी नहीं बनाता। आसपास के संदर्भ की जांच करें और स्वतंत्र रूप से पुष्टि करें।',
      originalMessageLabel: 'मूल संदेश (ज्यों का त्यों)',
      clearSelection: 'चयन हटाएं',
    },
    scanner: {
      title: 'स्क्रीनशॉट स्कैनर',
      subtitle: 'संदिग्ध संदेश का स्क्रीनशॉट अपलोड करें। विश्लेषण से पहले निकाला गया टेक्स्ट जांचें।',
      dropPrompt: 'स्क्रीनशॉट यहां खींचें या चुनने के लिए क्लिक करें',
      supportedFormats: 'PNG, JPG, JPEG · अधिकतम 5 MB',
      extracting: 'छवि से टेक्स्ट निकाला जा रहा है...',
      extractingLocal: 'ब्राउज़र में Tesseract OCR चल रहा है...',
      extractedText: 'निकाला गया टेक्स्ट (संपादन योग्य)',
      extractedHint: 'विश्लेषण से पहले टेक्स्ट जांचें या सुधारें।',
      analyzeExtracted: 'टेक्स्ट का विश्लेषण करें',
      clearUpload: 'हटाएं',
      safetyNotice: 'निकाले गए लिंक कभी खोले या चलाए नहीं जाते।',
    },
    context: {
      title: 'भुगतान संदर्भ जोखिम मूल्यांकन',
      subtitle: 'भुगतान की पूरी परिस्थिति जांचें — कौन मांग रहा है, क्यों और कितनी जल्दबाजी में।',
      amount: 'भुगतान राशि (INR)',
      recipientType: 'प्राप्तकर्ता प्रकार',
      purpose: 'भुगतान का उद्देश्य',
      source: 'अनुरोध का माध्यम',
      isKnown: 'क्या आप इस प्राप्तकर्ता को व्यक्तिगत रूप से जानते हैं?',
      isUrgent: 'क्या भुगतान को तत्काल बताया गया है?',
      isPressured: 'क्या कोई अभी भुगतान के लिए दबाव डाल रहा है?',
      involvesHook: 'क्या इसमें केवाईसी, रिफंड, इनाम या वेरिफिकेशन शामिल है?',
      asksPinQr: 'पैसे पाने के लिए यूपीआई पिन या QR स्कैन करने को कहा गया?',
      asksRemoteApp: 'अज्ञात या स्क्रीन-शेयरिंग ऐप इंस्टॉल करने को कहा गया?',
      notes: 'अतिरिक्त विवरण (वैकल्पिक)',
      notesPlaceholder: 'कॉलर या भेजने वाले ने क्या कहा...',
      assessBtn: 'जोखिम का आकलन करें',
      verifyDisclaimer: 'यह ऐप वास्तविक बैंक खातों या यूपीआई आईडी का सत्यापन नहीं करता।',
      yes: 'हां',
      no: 'नहीं',
    },
    emotions: {
      title: 'भावनात्मक हेरफेर डिटेक्टर',
      subtitle: 'जल्दबाजी में भुगतान कराने वाली मनोवैज्ञानिक रणनीतियों को पहचानें।',
      inputLabel: 'संदेश या कॉल विवरण',
      detectBtn: 'भावनात्मक रणनीतियां पहचानें',
      tryExample: 'उदाहरण लोड करें',
      categories: {
        Fear: 'डर का उपयोग',
        Urgency: 'जल्दबाजी का दबाव',
        Reward: 'लालच / इनाम',
        Authority: 'अधिकारी होने का ढोंग',
        Trust: 'भरोसे का दुरुपयोग',
        Threat: 'धमकी आधारित दबाव',
      },
    },
    explainer: {
      title: 'स्कैम पैटर्न गाइड',
      subtitle: 'जानें कि आम डिजिटल भुगतान धोखाधड़ी कैसे काम करती हैं और उनसे कैसे बचें।',
      howItWorks: 'यह धोखाधड़ी कैसे होती है',
      warningSigns: 'चेतावनी संकेत',
      prevention: 'बचाव के उपाय',
      quizTitle: 'स्कैम पहचानें क्विज़',
      quizSubtitle: 'व्यावहारिक उदाहरणों के साथ अभ्यास करें।',
      checkAnswer: 'उत्तर जांचें',
      nextQuestion: 'अगला प्रश्न',
    },
    circle: {
      title: 'ट्रस्टेड सर्कल',
      subtitle: 'भुगतान करने से पहले किसी भरोसेमंद व्यक्ति से दूसरी राय लें।',
      simulatedNotice:
        'हैकथॉन प्रोटोटाइप: सूचनाएं केवल ऐप के भीतर सिम्युलेट की जाती हैं। कोई वास्तविक SMS या ईमेल नहीं भेजा जाता।',
      addContactTitle: 'भरोसेमंद संपर्क जोड़ें',
      name: 'नाम',
      email: 'ईमेल',
      relationship: 'संबंध',
      addBtn: 'जोड़ें',
      requestTitle: 'दूसरी राय का अनुरोध करें',
      selectContact: 'संपर्क चुनें',
      selectScan: 'सहेजा गया स्कैन चुनें',
      consentLabel: 'मैं इस स्कैन सारांश को सिम्युलेटेड समीक्षा अनुरोध में साझा करने की सहमति देता हूं।',
      noteLabel: 'अतिरिक्त नोट (वैकल्पिक)',
      sendRequestBtn: 'समीक्षा अनुरोध बनाएं',
      reviewsTitle: 'समीक्षा अनुरोध (सिम्युलेटेड इन-ऐप)',
      simulateResponse: 'संपर्क की प्रतिक्रिया सिम्युलेट करें',
      looksSuspicious: 'संदिग्ध लगता है',
      needsVerification: 'और जांच की जरूरत है',
      unableDetermine: 'तय नहीं हो सका',
      pending: 'लंबित',
      responded: 'जवाब मिला',
      emptyContacts: 'शुरू करने के लिए किसी भरोसेमंद मित्र या परिजन को जोड़ें।',
      emptyReviews: 'अभी कोई अनुरोध नहीं है।',
    },
    learning: {
      title: 'स्कैम लर्निंग सेंटर',
      subtitle: '10 इंटरैक्टिव काल्पनिक परिदृश्यों को पूरा कर अपनी सुरक्षा समझ बढ़ाएं।',
      completedLabel: 'पूर्ण',
      accuracyLabel: 'सही उत्तर',
      pointsLabel: 'कुल अंक',
      submitAnswer: 'उत्तर सबमिट करें',
      correct: 'सही उत्तर',
      incorrect: 'गलत उत्तर',
      keyTakeaways: 'मुख्य सीख',
      signInProgress: 'प्रगति और अंक सहेजने के लिए साइन इन करें।',
    },
    history: {
      title: 'स्कैन इतिहास',
      subtitle: 'अपने सहेजे गए विश्लेषण रिकॉर्ड खोजें और प्रबंधित करें।',
      searchPlaceholder: 'शीर्षक या संदेश से खोजें...',
      allRisks: 'सभी जोखिम स्तर',
      allTypes: 'सभी प्रकार',
      clearAll: 'सब हटाएं',
      confirmClear: 'पुष्टि करें',
      cancel: 'रद्द करें',
      deleteBtn: 'हटाएं',
      viewDetails: 'देखें',
      close: 'बंद करें',
      empty: 'कोई मिलान रिकॉर्ड नहीं मिला।',
      dateCol: 'तिथि व समय',
      typeCol: 'प्रकार',
      summaryCol: 'शीर्षक / सारांश',
      scoreCol: 'स्कोर',
      levelCol: 'स्तर',
      actionsCol: 'क्रियाएं',
    },
    profile: {
      title: 'प्रोफाइल व गोपनीयता सेटिंग्स',
      subtitle: 'अपना खाता, भाषा और डेटा प्राथमिकताएं प्रबंधित करें।',
      accountInfo: 'खाता विवरण',
      fullName: 'पूरा नाम',
      email: 'ईमेल पता',
      preferredLanguage: 'पसंदीदा भाषा',
      saveBtn: 'सहेजें',
      saved: 'प्राथमिकताएं सहेजी गईं।',
      privacyTitle: 'गोपनीयता व डेटा नियंत्रण',
      autoSaveLabel: 'विश्लेषण करते समय स्कैन स्वतः सहेजें',
      consentDefaultLabel: 'ट्रस्टेड सर्कल में साझा करने से पहले स्पष्ट सहमति लें',
      neverCollectedTitle: 'जो डेटा कभी एकत्र नहीं किया जाता',
      neverCollectedDesc: 'UPI Sentinel कभी आपका यूपीआई पिन, ओटीपी, सीवीवी या बैंकिंग पासवर्ड नहीं मांगता या सहेजता।',
      retentionTitle: 'डेटा संग्रहण',
      retentionDesc: 'आपके रिकॉर्ड आपके खाते से जुड़े स्थानीय SQLite डेटाबेस में सुरक्षित रहते हैं। आप कभी भी इन्हें हटा सकते हैं।',
      signOutBtn: 'लॉग आउट',
    },
    common: {
      loading: 'लोड हो रहा है...',
      error: 'कुछ गलत हुआ। कृपया पुनः प्रयास करें।',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      remove: 'हटाएं',
      signInPrompt: 'अपने रिकॉर्ड देखने के लिए साइन इन करें।',
    },
  },
};
