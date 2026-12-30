export type LangCode = 'en' | 'ta' | 'hi';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export type EmotionCategory =
  | 'Fear'
  | 'Urgency'
  | 'Reward'
  | 'Authority'
  | 'Trust'
  | 'Threat';

export interface EmotionalTacticResult {
  category: EmotionCategory;
  detected: boolean;
  snippet: string;
  explanation: string;
  whySuspicious: string;
}

export interface AnalysisIndicator {
  id: string;
  label: string;
  weight: number;
  snippet: string;
  group: 'credential' | 'payment' | 'link' | 'urgency' | 'pretext' | 'authority' | 'benign';
}

<<<<<<< HEAD
=======
export type RiskFactorKey =
  | 'urgency_pressure'
  | 'unknown_sender'
  | 'credential_request'
  | 'suspicious_payment'
  | 'fake_claims'
  | 'emotional_manipulation';

export type FactorStatus = 'detected' | 'not_detected' | 'uncertain';

export interface RiskFactorBreakdown {
  key: RiskFactorKey;
  label: string;
  status: FactorStatus;
  raw_points: number;
  contribution_points: number;
  max_points: number;
  share_percent: number;
  reason: string;
  evidence: string[];
}

export interface RiskScoreAdjustment {
  id: string;
  label: string;
  points: number;
}

export interface RiskScoreExplanation {
  overall_score: number;
  risk_level: RiskLevel;
  rationale: string;
  score_adjustments: RiskScoreAdjustment[];
  factors: RiskFactorBreakdown[];
  detected_warnings: string[];
  uncertain_items: string[];
}

>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
export interface StructuredAnalysisResult {
  risk_score: number;
  risk_level: RiskLevel;
  confidence: 'Low' | 'Medium' | 'High';
  engine_mode: 'gemini_ai' | 'rule_fallback';
  fallback_reason?: string;
  summary: string;
  detected_indicators: string[];
  indicator_details: AnalysisIndicator[];
  emotional_tactics: EmotionalTacticResult[];
  scam_techniques: string[];
  suspicious_statements: string[];
  warning_signs: string[];
  recommendation: string;
  uncertainty_note: string;
<<<<<<< HEAD
=======
  risk_breakdown: RiskScoreExplanation;
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  input_language: LangCode;
  explanation_language: LangCode;
}

interface RuleDef {
  id: string;
  group: AnalysisIndicator['group'];
  weight: number;
  patterns: RegExp[];
  labels: Record<LangCode, string>;
}

const RULES: RuleDef[] = [
  {
    id: 'otp_request',
    group: 'credential',
    weight: 34,
    patterns: [
      /\b(send|share|enter|tell|forward|give|provide|verify)\b.{0,28}\b(otp|one[\s-]?time[\s-]?password)\b/i,
      /\b(otp|one[\s-]?time[\s-]?password)\b.{0,24}\b(share|send|enter|tell|required|to\s+reactivate|to\s+verify|to\s+cancel)\b/i,
      /(ஓடிபி|ஒருமுறை கடவுச்சொல்).{0,25}(அனுப்ப|பகிர|சொல்ல|உள்ளிட|கொடுக்க)/i,
      /(ஓடிபி|ஒருமுறை கடவுச்சொல்).{0,25}(அனுப்பு|பகிர்|சொல்ல|உள்ளிடு|கொடு)/i,
      /(अंश|ओटीपी|वन टाइम पासवर्ड).{0,25}(शेयर|भेज|बता|दर्ज|दें)/i,
    ],
    labels: {
      en: 'OTP sharing request',
      ta: 'ஓடிபி (OTP) பகிர்வு கோரிக்கை',
      hi: 'ओटीपी (OTP) साझा करने का अनुरोध',
    },
  },
  {
    id: 'pin_credential_request',
    group: 'credential',
    weight: 38,
    patterns: [
      /\b(enter|share|send|type|tell|reveal|give)\b.{0,28}\b(upi[\s-]?pin|mpin|atm[\s-]?pin|pin|cvv|password|netbanking)\b/i,
      /\b(upi[\s-]?pin|mpin|cvv)\b.{0,24}\b(to\s+receive|to\s+get|refund|credit|cashback|verify)\b/i,
      /(யூபிஐ பின்|பின் எண்|கடவுச்சொல்|சிவிவி).{0,25}(உள்ளிடு|பகிர்|அனுப்பு|கொடு|பெற)/i,
      /(यूपीआई पिन|पिन|सीवीवी|पासवर्ड).{0,25}(दर्ज|शेयर|भेज|डालें|बताएं)/i,
    ],
    labels: {
      en: 'UPI PIN or banking credential request',
      ta: 'UPI பின் அல்லது வங்கி தகவல் கோரிக்கை',
      hi: 'यूपीआई पिन या बैंकिंग विवरण का अनुरोध',
    },
  },
  {
    id: 'qr_receive_trap',
    group: 'payment',
    weight: 34,
    patterns: [
      /\bscan\b.{0,30}\bqr\b.{0,40}\b(receive|refund|get\s+money|credit|cashback|prize|accept|claim)\b/i,
      /\b(receive|refund|cashback)\b.{0,35}\bscan\b.{0,25}\bqr\b/i,
      /\bscan\s+(this\s+)?qr\s+code\b/i,
      /(க்யூஆர்|QR).{0,35}(ஸ்கேன்|பணம் பெற|திருப்பி|ரீபண்ட்|கேஷ்பேக்)/i,
      /(क्यूआर|QR).{0,35}(स्कैन|पैसे पा|रिफंड|कैशबैक|प्राप्त)/i,
    ],
    labels: {
      en: 'Suspicious QR code payment trap',
      ta: 'சந்தேகத்திற்குரிய QR குறியீடு கட்டண பொறி',
      hi: 'संदिग्ध QR कोड भुगतान जाल',
    },
  },
  {
    id: 'remote_app_install',
    group: 'payment',
    weight: 36,
    patterns: [
      /\b(install|download)\b.{0,30}\b(anydesk|teamviewer|quicksupport|rustdesk|apk|remote|support\s+app|this\s+app)\b/i,
      /\b(screen\s*share|remote\s+access)\b/i,
      /(anydesk|teamviewer|ஆப்|செயலி).{0,25}(பதிவிறக்க|நிறுவ|இன்ஸ்டால்)/i,
      /(anydesk|teamviewer|ऐप|एप्लिकेशन).{0,25}(डाउनलोड|इंस्टॉल|चालू)/i,
    ],
    labels: {
      en: 'Request to install remote-access or unknown app',
      ta: 'தெரியாத அல்லது ரிமோட் ஆப் நிறுவும் கோரிக்கை',
      hi: 'अज्ञात या रिमोट-एक्सेस ऐप इंस्टॉल करने का अनुरोध',
    },
  },
  {
    id: 'verification_fee',
    group: 'payment',
    weight: 28,
    patterns: [
      /\b(pay|transfer|send)\b.{0,35}\b(verification|processing|registration|release|unlock|clearance|security|delivery)\s*(fee|charge|amount|deposit)\b/i,
      /\b(verification\s+fee|processing\s+fee|registration\s+fee|unlock\s+your\s+prize|customs\s+fee)\b/i,
      /(சரிபார்ப்பு கட்டணம்|செயலாக்க கட்டணம்|பதிவு கட்டணம்|கட்டணம் செலுத்த)/i,
      /(वेरिफिकेशन फीस|प्रोसेसिंग फीस|पंजीकरण शुल्क|शुल्क जमा)/i,
    ],
    labels: {
      en: 'Upfront verification or processing fee demand',
      ta: 'முன்பண சரிபார்ப்பு அல்லது செயலாக்க கட்டண கோரிக்கை',
      hi: 'अग्रिम वेरिफिकेशन या प्रोसेसिंग शुल्क की मांग',
    },
  },
  {
    id: 'collect_request',
    group: 'payment',
    weight: 26,
    patterns: [
      /\b(approve|accept)\b.{0,28}\b(collect\s+request|payment\s+request|upi\s+request|mandate)\b/i,
      /\bcollect\s+request\b.{0,35}\b(receive|refund|cashback|verify|accept)\b/i,
      /(பண கோரிக்கை|கலெக்ட்).{0,25}(அனுமதி|ஏற்க|சரிபார்க்க)/i,
      /(कलेक्ट रिक्वेस्ट|पेमेंट रिक्वेस्ट).{0,25}(स्वीकार|अप्रूव|मंजूरी)/i,
    ],
    labels: {
      en: 'Suspicious UPI collect request instruction',
      ta: 'சந்தேகத்திற்குரிய UPI கலெக்ட் கோரிக்கை',
      hi: 'संदिग्ध यूपीआई कलेक्ट रिक्वेस्ट निर्देश',
    },
  },
  {
    id: 'account_blocked_threat',
    group: 'urgency',
    weight: 22,
    patterns: [
      /\b(account|card|upi|wallet|sim|number|power|electricity)\b.{0,32}\b(will\s+be\s+blocked|blocked|suspended|deactivated|frozen|disconnected|closed|terminated)\b/i,
      /\b(legal\s+action|arrest|police|fir|warrant|penalty|fine)\b/i,
      /(கணக்கு|வங்கி கணக்கு|மின் இணைப்பு|சிம்).{0,25}(முடக்க|நிறுத்த|துண்டிக்க|ரத்து)/i,
      /(खाता|अकाउंट|बिजली|सिम).{0,25}(बंद|ब्लॉक|निलंबित|काट|फ्रीज)/i,
    ],
    labels: {
      en: 'Account suspension or penalty threat',
      ta: 'கணக்கு முடக்கம் அல்லது அபராத மிரட்டல்',
      hi: 'खाता बंद होने या दंड की धमकी',
    },
  },
  {
    id: 'kyc_expired',
    group: 'pretext',
    weight: 20,
    patterns: [
      /\b(kyc|re-?kyc|pan\s+update|aadhaar\s+link|account\s+verification)\b.{0,28}\b(expired|pending|suspended|update|mandatory|incomplete|verify)\b/i,
      /\b(update\s+your\s+kyc|complete\s+kyc|kyc\s+is\s+expired)\b/i,
      /(கே\.?ஒய்\.?சி|KYC).{0,25}(காலாவதி|புதுப்பிக்க|நிலுவை|முடிக்க|சரிபார்க்க)/i,
      /(केवाईसी|KYC).{0,25}(समाप्त|अपडेट|लंबित|बंद|पूरा)/i,
    ],
    labels: {
      en: 'KYC expiration or update pretext',
      ta: 'KYC காலாவதி அல்லது புதுப்பிப்பு காரணம்',
      hi: 'केवाईसी समाप्ति या अपडेट का बहाना',
    },
  },
  {
    id: 'reward_lottery_lure',
    group: 'pretext',
    weight: 22,
    patterns: [
      /\b(congratulations|congrats|winner|won|lottery|jackpot|lucky\s+draw|claim\s+your\s+(prize|reward|bonus|gift|cashback)|free\s+iphone)\b/i,
      /\b(guaranteed\s+return|double\s+your\s+money|work\s+from\s+home.{0,25}daily|earn\s+(rs\.?|₹)?\s*\d{3,5}\s*(per|\/)\s*day)\b/i,
      /(வாழ்த்துக்கள்|வெற்றி|பரிசு|லாட்டரி|கேஷ்பேக்|இலவச)/i,
      /(बधाई|जीत|इनाम|लॉटरी|लकी ड्रॉ|कैशबैक|मुफ्त)/i,
    ],
    labels: {
      en: 'Unexpected reward, prize, or guaranteed-profit claim',
      ta: 'எதிர்பாராத பரிசு அல்லது அதிக லாப வாக்குறுதி',
      hi: 'अप्रत्याशित इनाम, लॉटरी या निश्चित लाभ का दावा',
    },
  },
  {
    id: 'refund_pending',
    group: 'pretext',
    weight: 16,
    patterns: [
      /\b(refund|reversal|excess\s+payment|failed\s+transaction).{0,28}\b(pending|approved|ready|click|claim|call|scan|verify)\b/i,
      /\b(pending\s+refund|claim\s+refund)\b/i,
      /(ரீபண்ட்|பணம் திரும்ப|திரும்பப் பெறு).{0,25}(நிலுவை|கிளிக்|அழைக்க|பெற)/i,
      /(रिफंड|वापसी).{0,25}(लंबित|क्लेम|क्लिक|कॉल|तुरंत)/i,
    ],
    labels: {
      en: 'Pending refund claim prompt',
      ta: 'நிலுவையில் உள்ள ரீபண்ட் கோரிக்கை',
      hi: 'लंबित रिफंड दावा संदेश',
    },
  },
  {
    id: 'urgency_pressure',
    group: 'urgency',
    weight: 16,
    patterns: [
      /\b(immediately|urgent|urgently|right\s+now|within\s+\d+\s*(min|minute|minutes|hour|hours|hrs)|before\s+midnight|last\s+chance|final\s+warning|act\s+fast|expire\s+today)\b/i,
      /(உடனடியாக|அவசரம்|சில நிமிடங்களில்|\d+\s*நிமிட|இன்றே கடைசி|கடைசி எச்சரிக்கை)/i,
      /(तुरंत|अति आवश्यक|अभी|\d+\s*मिनट|आज अंतिम|अंतिम चेतावनी|जल्दी करें)/i,
    ],
    labels: {
      en: 'Urgent deadline or immediate action pressure',
      ta: 'அவசர காலக்கெடு அல்லது உடனடி நடவடிக்கை அழுத்தம்',
      hi: 'तत्काल समय-सीमा या तुरंत कार्रवाई का दबाव',
    },
  },
  {
    id: 'suspicious_link',
    group: 'link',
    weight: 22,
    patterns: [
      /\b(bit\.ly|tinyurl\.com|rb\.gy|t\.co|goo\.gl|cutt\.ly|is\.gd|shorturl\.at)\/\S+/i,
      /https?:\/\/[^\s]*?(kyc|verify|update|secure|bank|refund|reward|claim|alert|upi|pay)[^\s]*/i,
      /https?:\/\/[^\s]*?\.(xyz|top|tk|ml|ga|click|zip|shop|example|info|live)\b[^\s]*/i,
    ],
    labels: {
      en: 'Suspicious or shortened external link',
      ta: 'சந்தேகத்திற்குரிய அல்லது சுருக்கப்பட்ட வெளிப்புற இணைப்பு',
      hi: 'संदिग्ध या छोटा किया गया बाहरी लिंक',
    },
  },
  {
    id: 'authority_impersonation',
    group: 'authority',
    weight: 14,
    patterns: [
      /\b(rbi|reserve\s+bank|income\s+tax|cyber\s+crime|police|trai|customs|bank\s+manager|customer\s+care\s+officer|npc[il]|official\s+helpline)\b/i,
      /(ரிசர்வ் வங்கி|வங்கி அதிகாரி|காவல்துறை|வரித்துறை|வாடிக்கையாளர் சேவை)/i,
      /(आरबीआई|रिजर्व बैंक|बैंक अधिकारी|पुलिस|साइबर क्राइम|कस्टमर केयर)/i,
    ],
    labels: {
      en: 'Claims authority or official institution status',
      ta: 'அதிகாரி அல்லது வங்கி நிறுவனம் என உரிமை கோரல்',
      hi: 'बैंक अधिकारी या सरकारी संस्था होने का दावा',
    },
  },
];

// Protective bank alert language that helps distinguish genuine alerts from scams
const BENIGN_PATTERNS: RegExp[] = [
  /\b(never|do\s+not|don't)\s+share\s+(your\s+)?(otp|pin|cvv|password)\b/i,
  /\bif\s+not\s+done\s+by\s+you\b/i,
  /\b(credited|debited)\s+(to|from)\s+a\/?c\s*[x*]+\d{2,6}\b/i,
  /\bavl\.?\s*bal\b|\bavailable\s+balance\b/i,
  /(யாரிடமும் பகிர வேண்டாம்|பகிராதீர்கள்)/i,
  /(किसी से साझा न करें|शेयर न करें)/i,
];

interface EmotionDef {
  category: EmotionCategory;
  patterns: RegExp[];
  explanation: Record<LangCode, string>;
  whySuspicious: Record<LangCode, string>;
}

const EMOTION_DEFS: EmotionDef[] = [
  {
    category: 'Fear',
    patterns: [
      /\b(blocked|suspended|frozen|deactivated|disconnected|compromised|hacked|unauthorized|lose\s+access|arrest|legal\s+action)\b/i,
      /(முடக்க|நிறுத்த|துண்டிக்க|ஹேக்|சட்ட நடவடிக்கை|கைது)/i,
      /(बंद|ब्लॉक|फ्रीज|हैक|गिरफ्तारी|कानूनी कार्रवाई|नुकसान)/i,
    ],
    explanation: {
      en: 'Triggers anxiety about losing access to your bank account, phone service, or money.',
      ta: 'உங்கள் வங்கி கணக்கு அல்லது பணத்தை இழந்துவிடுவீர்கள் என்ற பயத்தை உருவாக்குகிறது.',
      hi: 'आपके बैंक खाते, सेवा या पैसों तक पहुंच खोने का डर पैदा किया जा रहा है।',
    },
    whySuspicious: {
      en: 'Scammers rely on panic so people act before checking an official app or bank branch.',
      ta: 'அதிகாரப்பூர்வ செயலியில் சரிபார்க்கும் முன்பே பயத்தில் முடிவு எடுக்க வைப்பதே மோசடியாளர்களின் நோக்கம்.',
      hi: 'घबराहट में व्यक्ति आधिकारिक ऐप या बैंक से पुष्टि किए बिना जल्दबाजी में कदम उठाता है।',
    },
  },
  {
    category: 'Urgency',
    patterns: [
      /\b(immediately|urgent|right\s+now|within\s+\d+\s*(min|minute|minutes|hour|hours|hrs)|before\s+midnight|today\s+only|last\s+chance|final\s+warning|expire|hurry)\b/i,
      /(உடனடியாக|அவசரம்|நிமிடங்களில்|இன்றே|கடைசி வாய்ப்பு|காலாவதி)/i,
      /(तुरंत|अभी|मिनटों में|आज अंतिम|अंतिम चेतावनी|जल्दी|समय समाप्त)/i,
    ],
    explanation: {
      en: 'Compresses your decision window to stop you from pausing or asking a trusted contact.',
      ta: 'சிந்திப்பதற்கோ அல்லது நம்பகமானவர்களிடம் கேட்பதற்கோ நேரம் கொடுக்காமல் அழுத்தம் தருகிறது.',
      hi: 'सोचने या किसी भरोसेमंद व्यक्ति से सलाह लेने का समय छीनने की कोशिश की जाती है।',
    },
    whySuspicious: {
      en: 'Real financial institutions give reasonable notice periods and multiple official channels.',
      ta: 'உண்மையான வங்கிகள் போதுமான கால அவகாசமும் அதிகாரப்பூர்வ வழிகளையும் வழங்குகின்றன.',
      hi: 'असली बैंक और संस्थाएं उचित समय सीमा और आधिकारिक माध्यम प्रदान करती हैं।',
    },
  },
  {
    category: 'Reward',
    patterns: [
      /\b(congratulations|congrats|won|winner|prize|lottery|reward|cashback|bonus|jackpot|double\s+your\s+money|guaranteed\s+return|free\s+gift)\b/i,
      /(வாழ்த்துக்கள்|வெற்றி|பரிசு|லாட்டரி|கேஷ்பேக்|இலவச|இரட்டிப்பு)/i,
      /(बधाई|इनाम|लॉटरी|कैशबैक|बोनस|मुफ्त|दोगुना)/i,
    ],
    explanation: {
      en: 'Uses excitement or greed to lower skepticism around unusual payment instructions.',
      ta: 'ஆர்வத்தையும் ஆசையையும் தூண்டி சந்தேகத்தை குறைக்க முயற்சிக்கிறது.',
      hi: 'उत्साह या लालच जगाकर असामान्य भुगतान निर्देशों पर शक कम किया जाता है।',
    },
    whySuspicious: {
      en: 'Genuine rewards never require paying a processing fee or entering your UPI PIN.',
      ta: 'உண்மையான பரிசுகளுக்கு கட்டணம் செலுத்தவோ UPI பின் உள்ளிடவோ தேவையில்லை.',
      hi: 'असली इनाम या कैशबैक के लिए कभी प्रोसेसिंग फीस या यूपीआई पिन नहीं मांगा जाता।',
    },
  },
  {
    category: 'Authority',
    patterns: [
      /\b(rbi|reserve\s+bank|bank\s+manager|income\s+tax|cyber\s+crime|police|trai|government|official\s+helpline|customer\s+care|compliance\s+team)\b/i,
      /(ரிசர்வ் வங்கி|வங்கி அதிகாரி|காவல்துறை|அரசு|வரித்துறை|வாடிக்கையாளர் சேவை)/i,
      /(आरबीआई|बैंक अधिकारी|पुलिस|सरकार|आयकर|साइबर क्राइम|कस्टमर केयर)/i,
    ],
    explanation: {
      en: 'Invokes a powerful institution so the request feels mandatory and unquestionable.',
      ta: 'உயர் அதிகாரம் கொண்ட நிறுவனத்தின் பெயரை பயன்படுத்தி நம்பகத்தன்மையை உருவாக்குகிறது.',
      hi: 'बड़ी संस्था या अधिकारी का नाम लेकर संदेश को विश्वसनीय और अनिवार्य दिखाया जाता है।',
    },
    whySuspicious: {
      en: 'Attackers routinely impersonate banks and regulators; official staff never ask for OTP or PIN.',
      ta: 'உண்மையான அதிகாரிகள் ஒருபோதும் OTP அல்லது PIN எண்களை கேட்பதில்லை.',
      hi: 'असली अधिकारी कभी भी फोन या संदेश पर ओटीपी या पिन नहीं मांगते।',
    },
  },
  {
    category: 'Trust',
    patterns: [
      /\b(dear\s+(buyer|customer|sir|madam|friend)|sending\s+your\s+refund|helping\s+you|kindly\s+cooperate|trust\s+me|family\s+emergency|boss|hr\s+team|from\s+your\s+friend)\b/i,
      /(அன்பான|நண்பர்|உதவி|பணம் திருப்பி|தயவுசெய்து|அவசர உதவி)/i,
      /(प्रिय|दोस्त|मदद|रिफंड भेज|कृपया सहयोग|भरोसा)/i,
    ],
    explanation: {
      en: 'Adopts a polite, helpful, or familiar tone to make you feel safe complying quickly.',
      ta: 'நட்பு அல்லது உதவிகரமான தொனியைப் பயன்படுத்தி உங்களை நம்ப வைக்கிறது.',
      hi: 'विनम्र, मददगार या परिचित लहजे का उपयोग करके भरोसा जीता जाता है।',
    },
    whySuspicious: {
      en: 'Polite language does not verify identity—always check the source outside the message.',
      ta: 'பணிவான வார்த்தைகள் அடையாளத்தை உறுதிப்படுத்தாது; எப்போதும் தனியாக சரிபார்க்கவும்.',
      hi: 'विनम्र भाषा पहचान की पुष्टि नहीं करती—हमेशा किसी दूसरे आधिकारिक माध्यम से जांचें।',
    },
  },
  {
    category: 'Threat',
    patterns: [
      /\b(will\s+be\s+blocked|penalty|fine|legal\s+notice|arrest\s+warrant|fir\s+filed|police\s+case|permanently\s+closed|service\s+terminated|account\s+frozen)\b/i,
      /(நிரந்தரமாக மூடப்படும்|அபராதம்|வழக்கு|எச்சரிக்கை|துண்டிக்கப்படும்)/i,
      /(स्थायी रूप से बंद|जुर्माना|एफआईआर|वारंट|काट दी जाएगी|मामला दर्ज)/i,
    ],
    explanation: {
      en: 'Pairs a payment or credential demand with an intimidating consequence if you refuse.',
      ta: 'இணங்கவில்லை என்றால் கடுமையான விளைவு ஏற்படும் என மிரட்டுகிறது.',
      hi: 'बात न मानने पर गंभीर परिणाम या कार्रवाई की धमकी दी जाती है।',
    },
    whySuspicious: {
      en: 'Coercive threats in payment messages are one of the strongest indicators of fraud.',
      ta: 'கட்டண செய்திகளில் மிரட்டல் மொழி இருப்பது மோசடிக்கான முக்கிய அறிகுறி.',
      hi: 'भुगतान संदेशों में धमकी भरी भाषा धोखाधड़ी का सबसे बड़ा संकेत है।',
    },
  },
];

export function detectLanguage(text: string): LangCode {
  const tamilMatches = text.match(/[\u0B80-\u0BFF]/g)?.length ?? 0;
  const devanagariMatches = text.match(/[\u0900-\u097F]/g)?.length ?? 0;
  if (tamilMatches >= 4 && tamilMatches >= devanagariMatches) return 'ta';
  if (devanagariMatches >= 4) return 'hi';
  return 'en';
}

function extractSnippet(text: string, regex: RegExp): string {
  const match = text.match(regex);
  if (!match || match.index === undefined) return '';
  const start = Math.max(0, match.index - 18);
  const end = Math.min(text.length, match.index + match[0].length + 22);
  return text.slice(start, end).trim().replace(/\s+/g, ' ');
}

const UNCERTAINTY_NOTES: Record<LangCode, string> = {
  en: 'Risk scores are automated estimates, not guarantees. A low score does not prove a sender is authentic—always verify independently.',
  ta: 'ஆபத்து மதிப்பெண்கள் தானியங்கி கணிப்புகள் மட்டுமே; உத்தரவாதம் அல்ல. குறைந்த மதிப்பெண் பாதுகாப்புக்கு உறுதியான சான்று அல்ல.',
  hi: 'जोखिम स्कोर केवल स्वचालित अनुमान हैं, गारंटी नहीं। कम स्कोर का अर्थ यह नहीं कि संदेश पूरी तरह सुरक्षित है।',
};

const RECOMMENDATIONS: Record<RiskLevel, Record<LangCode, string>> = {
  HIGH: {
    en: 'Do not pay, click any links, scan QR codes, or share OTP/PIN. Verify directly using the official app or helpline printed on your bank card, and consider consulting a Trusted Circle contact.',
    ta: 'பணம் செலுத்த வேண்டாம், இணைப்புகளைத் தொட வேண்டாம், QR ஸ்கேன் செய்யவோ OTP/PIN பகிரவோ வேண்டாம். அதிகாரப்பூர்வ செயலி அல்லது வங்கி அட்டையில் உள்ள எண்ணில் மட்டும் சரிபார்க்கவும்.',
    hi: 'भुगतान न करें, किसी लिंक पर क्लिक न करें, QR स्कैन न करें और ओटीपी/पिन साझा न करें। केवल आधिकारिक ऐप या बैंक कार्ड पर दिए गए नंबर से पुष्टि करें।',
  },
  MEDIUM: {
    en: 'Pause before transferring money. Confirm the sender’s identity through an independent official channel and ask a trusted family member or friend if anything feels unusual.',
    ta: 'பணம் அனுப்புவதற்கு முன் நிறுத்தி சரிபார்க்கவும். அனுப்பியவரின் அடையாளத்தை வேறு அதிகாரப்பூர்வ வழியில் உறுதிப்படுத்தி, நம்பகமானவர்களிடம் ஆலோசிக்கவும்.',
    hi: 'पैसे भेजने से पहले रुकें। किसी अलग आधिकारिक माध्यम से भेजने वाले की पहचान जांचें और संदेह होने पर किसी भरोसेमंद व्यक्ति से सलाह लें।',
  },
  LOW: {
    en: 'No major scam indicators were detected in this text, but verify the sender, UPI recipient name, and payment amount inside your official app before approving any payment.',
    ta: 'இந்த செய்தியில் பெரிய மோசடி அறிகுறிகள் கண்டறியப்படவில்லை. இருப்பினும், பணம் செலுத்தும் முன் அதிகாரப்பூர்வ செயலியில் பெயர் மற்றும் தொகையைச் சரிபார்க்கவும்.',
    hi: 'इस संदेश में कोई बड़े धोखाधड़ी संकेत नहीं मिले हैं, फिर भी किसी भी भुगतान की पुष्टि से पहले आधिकारिक ऐप में प्राप्तकर्ता का नाम और राशि जांच लें।',
  },
};

<<<<<<< HEAD
export function analyzeTextRules(
  rawText: string,
  inputLanguage?: LangCode,
  explanationLanguage: LangCode = 'en'
=======
const FACTOR_META: Record<
  RiskFactorKey,
  { labels: Record<LangCode, string>; maxPoints: number }
> = {
  urgency_pressure: {
    maxPoints: 38,
    labels: {
      en: 'Urgency and pressure',
      ta: 'அவசரம் மற்றும் அழுத்தம்',
      hi: 'जल्दबाजी और दबाव',
    },
  },
  unknown_sender: {
    maxPoints: 32,
    labels: {
      en: 'Unknown sender or recipient',
      ta: 'தெரியாத அனுப்புநர் அல்லது பெறுநர்',
      hi: 'अज्ञात प्रेषक या प्राप्तकर्ता',
    },
  },
  credential_request: {
    maxPoints: 50,
    labels: {
      en: 'Requests for OTP, UPI PIN, or sensitive info',
      ta: 'OTP, UPI PIN அல்லது ரகசிய தகவல் கோரிக்கை',
      hi: 'OTP, UPI PIN या संवेदनशील जानकारी का अनुरोध',
    },
  },
  suspicious_payment: {
    maxPoints: 50,
    labels: {
      en: 'Suspicious payment instructions',
      ta: 'சந்தேகத்திற்குரிய கட்டண வழிமுறைகள்',
      hi: 'संदिग्ध भुगतान निर्देश',
    },
  },
  fake_claims: {
    maxPoints: 40,
    labels: {
      en: 'Fake rewards, refunds, or KYC claims',
      ta: 'போலி பரிசு, ரீபண்ட் அல்லது KYC கோரிக்கை',
      hi: 'फर्जी इनाम, रिफंड या केवाईसी दावे',
    },
  },
  emotional_manipulation: {
    maxPoints: 26,
    labels: {
      en: 'Emotional manipulation tactics',
      ta: 'உணர்ச்சி தூண்டல் உத்திகள்',
      hi: 'भावनात्मक हेरफेर की रणनीतियाँ',
    },
  },
};

function ruleIdToFactor(id: string): RiskFactorKey {
  switch (id) {
    case 'otp_request':
    case 'pin_credential_request':
    case 'remote_app':
      return 'credential_request';
    case 'account_blocked_threat':
    case 'urgency_pressure':
    case 'urgent_payment':
    case 'emotional_pressure':
      return 'urgency_pressure';
    case 'authority_impersonation':
    case 'unknown_recipient':
    case 'informal_source':
      return 'unknown_sender';
    case 'kyc_expired':
    case 'reward_lottery_lure':
    case 'refund_pending':
    case 'refund_or_prize_purpose':
    case 'investment_risk':
    case 'sensitive_hook':
      return 'fake_claims';
    default:
      return 'suspicious_payment';
  }
}

function buildFactorRationale(
  lang: LangCode,
  score: number,
  level: RiskLevel,
  detectedFactors: RiskFactorBreakdown[],
  benignHits: number
): string {
  const topNames = [...detectedFactors]
    .sort((a, b) => b.contribution_points - a.contribution_points)
    .slice(0, 2)
    .map((f) => f.label.toLowerCase());

  if (lang === 'ta') {
    if (level === 'HIGH') {
      return `முக்கியமாக ${topNames.join(' மற்றும் ')} காரணமாக இந்த மதிப்பெண் ${score}/100 (அதிக ஆபத்து) என கணிக்கப்பட்டுள்ளது. இது தானியங்கி மதிப்பீடு மட்டுமே.`;
    }
    if (level === 'MEDIUM') {
      return `${topNames.length ? topNames.join(' மற்றும் ') : 'சில எச்சரிக்கை அறிகுறிகள்'} கண்டறியப்பட்டதால் ${score}/100 (நடுத்தர ஆபத்து) என மதிப்பிடப்பட்டது. பணம் செலுத்தும் முன் தனியாகச் சரிபார்க்கவும்.`;
    }
    return benignHits > 0
      ? `பாதுகாப்பு மொழிநடை மட்டுமே காணப்படுவதால் ${score}/100 (குறைந்த ஆபத்து) வழங்கப்பட்டது. இருப்பினும் இது வங்கி கணக்கை உறுதிப்படுத்தாது.`
      : `வலுவான மோசடி அறிகுறிகள் எதுவும் பொருந்தாததால் அடிப்படை எச்சரிக்கை மதிப்பெண் ${score}/100 (குறைந்த ஆபத்து) வழங்கப்பட்டது.`;
  }

  if (lang === 'hi') {
    if (level === 'HIGH') {
      return `मुख्य रूप से ${topNames.join(' और ')} के कारण यह स्कोर ${score}/100 (उच्च जोखिम) निर्धारित किया गया है। यह केवल एक स्वचालित अनुमान है।`;
    }
    if (level === 'MEDIUM') {
      return `${topNames.length ? topNames.join(' और ') : 'कुछ सावधानी संकेत'} पाए जाने के कारण ${score}/100 (मध्यम जोखिम) दिया गया है। भुगतान से पहले स्वतंत्र रूप से जांचें।`;
    }
    return benignHits > 0
      ? `मानक सुरक्षा सूचना के कारण ${score}/100 (कम जोखिम) दिया गया है। फिर भी यह बैंक खाते की पुष्टि नहीं करता।`
      : `कोई बड़े धोखाधड़ी पैटर्न न मिलने के कारण आधारभूत सतर्कता स्कोर ${score}/100 (कम जोखिम) दिया गया है।`;
  }

  if (level === 'HIGH') {
    return `Assigned ${score}/100 (HIGH risk) primarily due to ${topNames.join(' and ')}. Multiple combined warning signals indicate elevated fraud risk, though this remains an automated estimate.`;
  }
  if (level === 'MEDIUM') {
    return `Assigned ${score}/100 (MEDIUM risk) because of ${topNames.length ? topNames.join(' and ') : 'cautionary signals'}. Pause and verify independently before approving any payment.`;
  }
  return benignHits > 0
    ? `Assigned ${score}/100 (LOW risk) because no credential, link, or payment demands were matched and standard bank safety wording appeared. A low score still does not verify sender identity.`
    : `Assigned ${score}/100 (LOW risk) because no major scam rules triggered in the submitted input. A modest baseline score is kept because text alone cannot guarantee safety.`;
}

function buildUncertaintyList(
  lang: LangCode,
  mode: 'message' | 'screenshot' | 'payment_context',
  isKnownReported = false
): string[] {
  if (lang === 'ta') {
    const items = [
      'உண்மையான வங்கிக் கணக்கு அல்லது UPI ID உரிமையாளரை சரிபார்க்க முடியாது.',
      'குறைந்த மதிப்பெண் அனுப்பியவரின் நம்பகத்தன்மைக்கு உத்தரவாதம் அளிக்காது.',
    ];
    if (mode === 'screenshot') {
      items.push('மங்கலான ஸ்கிரீன்ஷாட்களில் OCR சில எழுத்துகள் அல்லது இணைப்புகளைத் தவறவிடலாம்.');
    } else if (mode === 'payment_context' && isKnownReported) {
      items.push('“தெரிந்த பெறுநர்” என்பது நீங்கள் தெரிவித்த தகவல் மட்டுமே; அழைப்பு அல்லது கணக்கு ஹேக் ஆகவில்லை என உறுதிப்படுத்த முடியாது.');
    } else {
      items.push('உரைக்கு வெளியே நடந்த தொலைபேசி அழைப்புகள் அல்லது இணைப்பின் உள்ளடக்கம் பகுப்பாய்வுக்குக் கிடைக்கவில்லை.');
    }
    return items;
  }

  if (lang === 'hi') {
    const items = [
      'वास्तविक बैंक खाते या UPI आईडी के मालिक की पुष्टि नहीं की जा सकती।',
      'कम स्कोर भेजने वाले की प्रामाणिकता की गारंटी नहीं देता।',
    ];
    if (mode === 'screenshot') {
      items.push('धुंधले स्क्रीनशॉट में OCR कुछ अक्षर या लिंक छोड़ सकता है।');
    } else if (mode === 'payment_context' && isKnownReported) {
      items.push('“ज्ञात प्राप्तकर्ता” आपकी स्वयं दी गई जानकारी है; खाता हैक होने या प्रतिरूपण की पुष्टि नहीं की जा सकती।');
    } else {
      items.push('संदेश के बाहर हुई फोन कॉल या किसी बाहरी लिंक की सामग्री की जांच नहीं की गई है।');
    }
    return items;
  }

  const items = [
    'Real bank accounts, registered merchant names, and UPI ID ownership cannot be verified.',
    'A low score cannot guarantee a sender is legitimate or that a transaction is safe.',
  ];
  if (mode === 'screenshot') {
    items.push('OCR text extraction can miss tiny, cropped, or low-contrast details, and image links are never visited.');
  } else if (mode === 'payment_context' && isKnownReported) {
    items.push('Recipient familiarity is self-reported; account impersonation or compromised contacts cannot be ruled out.');
  } else {
    items.push('Off-platform context such as phone calls, caller ID spoofing, or external webpage contents is not visible to the engine.');
  }
  return items;
}

function finalizeBreakdownShares(factors: RiskFactorBreakdown[]): RiskFactorBreakdown[] {
  const positiveSum = factors.reduce((sum, f) => sum + Math.max(0, f.contribution_points), 0);
  if (positiveSum <= 0) {
    return factors.map((f) => ({ ...f, share_percent: 0 }));
  }
  return factors.map((f) => ({
    ...f,
    share_percent:
      f.contribution_points > 0
        ? Math.round((f.contribution_points / positiveSum) * 100)
        : 0,
  }));
}

export function analyzeTextRules(
  rawText: string,
  inputLanguage?: LangCode,
  explanationLanguage: LangCode = 'en',
  sourceMode: 'message' | 'screenshot' = 'message'
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
): StructuredAnalysisResult {
  const text = rawText.trim();
  const detectedLang = inputLanguage || detectLanguage(text);
  const indicators: AnalysisIndicator[] = [];
  let rawScore = 0;

  // Check benign protective phrasing first and strip negated safety advice
  // so legitimate bank alerts ("Never share OTP or PIN") do not trigger credential-theft rules.
  let benignHits = 0;
  for (const bp of BENIGN_PATTERNS) {
    if (bp.test(text)) benignHits += 1;
  }

  const ruleMatchText = text
    .replace(/\b(never|do\s+not|don't)\s+share\s+(your\s+)?(otp|pin|upi[\s-]?pin|cvv|password|details)(\s*(or|\/|,|and)\s*(otp|pin|upi[\s-]?pin|cvv|password|details))*/gi, ' ')
    .replace(/(ஓடிபி|பின்|கடவுச்சொல்).{0,25}(யாரிடமும்\s*பகிர\s*வேண்டாம்|பகிராதீர்கள்)/gi, ' ')
    .replace(/(ओटीपी|पिन|पासवर्ड).{0,25}(किसी\s*से\s*साझा\s*न\s*करें|शेयर\s*न\s*करें)/gi, ' ');

  for (const rule of RULES) {
    let matchedSnippet = '';
    for (const pattern of rule.patterns) {
      if (pattern.test(ruleMatchText)) {
        matchedSnippet = extractSnippet(ruleMatchText, pattern);
        break;
      }
    }
    if (matchedSnippet) {
      rawScore += rule.weight;
      indicators.push({
        id: rule.id,
        label: rule.labels[explanationLanguage],
        weight: rule.weight,
        snippet: matchedSnippet,
        group: rule.group,
      });
    }
  }

  // Context combination bonuses (do not rely solely on isolated keywords)
  const groups = new Set(indicators.map((i) => i.group));
<<<<<<< HEAD
  if (groups.has('credential') && groups.has('urgency')) rawScore += 14;
  if (groups.has('link') && (groups.has('pretext') || groups.has('urgency'))) rawScore += 12;
  if (groups.has('payment') && groups.has('pretext')) rawScore += 12;
  if (groups.has('authority') && (groups.has('credential') || groups.has('payment') || groups.has('link'))) {
    rawScore += 10;
=======
  const adjustments: RiskScoreAdjustment[] = [];
  if (groups.has('credential') && groups.has('urgency')) {
    rawScore += 14;
    adjustments.push({
      id: 'combo_credential_urgency',
      label:
        explanationLanguage === 'ta'
          ? 'இணைப்பு போனஸ்: ரகசிய தகவல் + அவசர அழுத்தம்'
          : explanationLanguage === 'hi'
            ? 'संयोजन बोनस: संवेदनशील जानकारी + जल्दबाजी'
            : 'Combination bonus: credential request + urgency',
      points: 14,
    });
  }
  if (groups.has('link') && (groups.has('pretext') || groups.has('urgency'))) {
    rawScore += 12;
    adjustments.push({
      id: 'combo_link_pretext',
      label:
        explanationLanguage === 'ta'
          ? 'இணைப்பு போனஸ்: சந்தேக இணைப்பு + அவசரம்/காரணம்'
          : explanationLanguage === 'hi'
            ? 'संयोजन बोनस: संदिग्ध लिंक + बहाना/जल्दबाजी'
            : 'Combination bonus: suspicious link + pretext/urgency',
      points: 12,
    });
  }
  if (groups.has('payment') && groups.has('pretext')) {
    rawScore += 12;
    adjustments.push({
      id: 'combo_payment_pretext',
      label:
        explanationLanguage === 'ta'
          ? 'இணைப்பு போனஸ்: கட்டண பொறி + போலி காரணம்'
          : explanationLanguage === 'hi'
            ? 'संयोजन बोनस: भुगतान जाल + फर्जी बहाना'
            : 'Combination bonus: payment instruction + fake claim',
      points: 12,
    });
  }
  if (
    groups.has('authority') &&
    (groups.has('credential') || groups.has('payment') || groups.has('link'))
  ) {
    rawScore += 10;
    adjustments.push({
      id: 'combo_authority_attack',
      label:
        explanationLanguage === 'ta'
          ? 'இணைப்பு போனஸ்: அதிகாரி ஆள்மாறாட்டம் + அபாய கோரிக்கை'
          : explanationLanguage === 'hi'
            ? 'संयोजन बोनस: अधिकारी ढोंग + जोखिमपूर्ण मांग'
            : 'Combination bonus: authority claim + high-risk ask',
      points: 10,
    });
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  }

  // Benign protective phrasing reduces false positives when no hard attack indicators exist
  const hasHardAttackSignal =
    groups.has('credential') || groups.has('payment') || groups.has('link');
  if (benignHits > 0 && !hasHardAttackSignal) {
<<<<<<< HEAD
    rawScore = Math.max(4, rawScore - benignHits * 14);
=======
    const before = rawScore;
    rawScore = Math.max(4, rawScore - benignHits * 14);
    const delta = Math.round(rawScore - before);
    if (delta !== 0) {
      adjustments.push({
        id: 'benign_safety_offset',
        label:
          explanationLanguage === 'ta'
            ? 'பாதுகாப்பு எச்சரிக்கை மொழிநடை குறைப்பு'
            : explanationLanguage === 'hi'
              ? 'सुरक्षा चेतावनी भाषा समायोजन'
              : 'Protective bank-alert wording offset',
        points: delta,
      });
    }
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  }

  // Single isolated soft indicator without payment/link/credential stays cautious, not hysterical
  if (indicators.length === 1 && !hasHardAttackSignal && rawScore < 35) {
<<<<<<< HEAD
    rawScore = Math.min(rawScore, 28);
=======
    const before = rawScore;
    rawScore = Math.min(rawScore, 28);
    const delta = Math.round(rawScore - before);
    if (delta !== 0) {
      adjustments.push({
        id: 'single_soft_cap',
        label:
          explanationLanguage === 'ta'
            ? 'தனித்த மென் அறிகுறி வரம்பு'
            : explanationLanguage === 'hi'
              ? 'एकल हल्के संकेत की सीमा'
              : 'Single soft-indicator caution cap',
        points: delta,
      });
    }
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  }

  // If text has zero matches, assign a modest baseline uncertainty score rather than claiming 0% guaranteed safe
  if (indicators.length === 0) {
<<<<<<< HEAD
    rawScore = benignHits > 0 ? 8 : 14;
  }

  const risk_score = Math.max(0, Math.min(99, Math.round(rawScore)));
=======
    const baseline = benignHits > 0 ? 8 : 14;
    rawScore = baseline;
    adjustments.length = 0;
    adjustments.push({
      id: 'baseline_uncertainty',
      label:
        explanationLanguage === 'ta'
          ? 'அடிப்படை சரிபார்க்கப்படாத நிச்சயமற்ற நிலை'
          : explanationLanguage === 'hi'
            ? 'आधारभूत असत्यापित अनिश्चितता स्कोर'
            : 'Unverified baseline (text cannot prove 0% risk)',
      points: baseline,
    });
  }

  const unclampedScore = Math.round(rawScore);
  const risk_score = Math.max(0, Math.min(99, unclampedScore));
  if (risk_score !== unclampedScore) {
    adjustments.push({
      id: 'score_clamp',
      label:
        explanationLanguage === 'ta'
          ? 'அதிகபட்ச மதிப்பெண் வரம்பு (0–99)'
          : explanationLanguage === 'hi'
            ? 'अधिकतम स्कोर सीमा (0–99)'
            : 'Scale ceiling adjustment (0–99)',
      points: risk_score - unclampedScore,
    });
  }

>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  const risk_level: RiskLevel =
    risk_score >= 68 ? 'HIGH' : risk_score >= 34 ? 'MEDIUM' : 'LOW';

  const emotional_tactics: EmotionalTacticResult[] = EMOTION_DEFS.map((def) => {
    let snippet = '';
    for (const pattern of def.patterns) {
      if (pattern.test(text)) {
        snippet = extractSnippet(text, pattern);
        break;
      }
    }
    return {
      category: def.category,
      detected: Boolean(snippet),
      snippet,
      explanation: def.explanation[explanationLanguage],
      whySuspicious: def.whySuspicious[explanationLanguage],
    };
  });

  const detectedEmotions = emotional_tactics.filter((t) => t.detected);
<<<<<<< HEAD
=======

  // Build deterministic 6-factor breakdown that reconciles mathematically with risk_score.
  const buckets = new Map<RiskFactorKey, AnalysisIndicator[]>();
  for (const key of Object.keys(FACTOR_META) as RiskFactorKey[]) {
    buckets.set(key, []);
  }
  for (const ind of indicators) {
    const k = ruleIdToFactor(ind.id);
    buckets.get(k)!.push(ind);
  }

  const factorReasons: Record<
    RiskFactorKey,
    { detected: Record<LangCode, string>; none: Record<LangCode, string>; uncertain?: Record<LangCode, string> }
  > = {
    urgency_pressure: {
      detected: {
        en: 'Matched deadline pressure or account-block warning wording intended to force quick action.',
        ta: 'அவசர காலக்கெடு அல்லது கணக்கு முடக்க மிரட்டல் வார்த்தைகள் கண்டறியப்பட்டன.',
        hi: 'तत्काल समय-सीमा या खाता बंद करने की चेतावनी वाले शब्द मिले हैं।',
      },
      none: {
        en: 'No urgent deadline or coercive suspension wording was found.',
        ta: 'அவசர காலக்கெடு அல்லது மிரட்டல் மொழிநடை காணப்படவில்லை.',
        hi: 'कोई तत्काल समय-सीमा या दबाव डालने वाली भाषा नहीं मिली।',
      },
    },
    unknown_sender: {
      detected: {
        en: 'Claims bank, regulator, or support authority, which cannot be verified from a message alone.',
        ta: 'வங்கி அல்லது அதிகாரி என உரிமை கோரப்படுகிறது; செய்தியால் மட்டும் இதை உறுதிப்படுத்த முடியாது.',
        hi: 'बैंक या अधिकारी होने का दावा किया गया है, जिसकी पुष्टि संदेश से नहीं हो सकती।',
      },
      none: {
        en: 'No official authority impersonation phrase was detected.',
        ta: 'அதிகாரி ஆள்மாறாட்டம் குறித்த வார்த்தைகள் காணப்படவில்லை.',
        hi: 'किसी अधिकारी या संस्था के रूप में ढोंग का संकेत नहीं मिला।',
      },
      uncertain: {
        en: 'Sender phone number, email, or UPI ID ownership cannot be verified from submitted text alone.',
        ta: 'அனுப்பியவரின் எண், மின்னஞ்சல் அல்லது UPI ID உண்மைத்தன்மையை உரையால் மட்டும் சரிபார்க்க முடியாது.',
        hi: 'भेजने वाले के नंबर, ईमेल या UPI आईडी के मालिक की पुष्टि केवल टेक्स्ट से नहीं हो सकती।',
      },
    },
    credential_request: {
      detected: {
        en: 'Asks you to share or enter sensitive secrets (OTP, UPI PIN, CVV, or password).',
        ta: 'OTP, UPI PIN, CVV அல்லது கடவுச்சொல் போன்ற ரகசிய தகவல்கள் கேட்கப்படுகின்றன.',
        hi: 'OTP, UPI PIN, CVV या पासवर्ड जैसी संवेदनशील जानकारी मांगी जा रही है।',
      },
      none: {
        en: 'No request to share OTP, UPI PIN, CVV, or banking passwords was detected.',
        ta: 'OTP, UPI PIN அல்லது கடவுச்சொல் கேட்கும் அறிகுறி இல்லை.',
        hi: 'OTP, UPI PIN या पासवर्ड मांगने का कोई संकेत नहीं मिला।',
      },
    },
    suspicious_payment: {
      detected: {
        en: 'Contains risky instructions such as QR-to-receive traps, collect requests, upfront fees, remote apps, or shortened links.',
        ta: 'QR பொறி, கலெக்ட் கோரிக்கை, முன்பண கட்டணம், ரிமோட் ஆப் அல்லது சந்தேக இணைப்பு கண்டறியப்பட்டது.',
        hi: 'QR जाल, कलेक्ट रिक्वेस्ट, अग्रिम शुल्क, रिमोट ऐप या संदिग्ध लिंक जैसे निर्देश मिले हैं।',
      },
      none: {
        en: 'No risky QR, collect-request, remote-app, upfront fee, or shortened-link instructions matched.',
        ta: 'சந்தேகத்திற்குரிய QR, கட்டணம், ரிமோட் ஆப் அல்லது இணைப்பு வழிமுறைகள் இல்லை.',
        hi: 'कोई संदिग्ध QR, अग्रिम शुल्क, रिमोट ऐप या छोटा लिंक नहीं मिला।',
      },
    },
    fake_claims: {
      detected: {
        en: 'Uses a common lure pretext such as expired KYC, unexpected prize/cashback, or pending refund claim.',
        ta: 'KYC காலாவதி, எதிர்பாராத பரிசு அல்லது ரீபண்ட் கோரிக்கை போன்ற தூண்டல் காரணம் காணப்படுகிறது.',
        hi: 'केवाईसी समाप्ति, अप्रत्याशित इनाम या लंबित रिफंड जैसा सामान्य प्रलोभन बहाना मिला है।',
      },
      none: {
        en: 'No prize, lottery, refund-claim, or expired-KYC pretext was matched.',
        ta: 'பரிசு, ரீபண்ட் அல்லது KYC காலாவதி போன்ற காரணங்கள் இல்லை.',
        hi: 'कोई इनाम, लॉटरी, रिफंड या केवाईसी बहाना नहीं मिला।',
      },
    },
    emotional_manipulation: {
      detected: {
        en: 'Psychological pressure cues detected. Reflected alongside rule weights and combination bonuses without double-counting.',
        ta: 'உளவியல் அழுத்த அறிகுறிகள் கண்டறியப்பட்டன. இரட்டைக் கணக்கீடு இன்றி விதி எடைகளுடன் இணைத்துக் காட்டப்படுகிறது.',
        hi: 'मनोवैज्ञानिक दबाव के संकेत मिले हैं। दोहरी गणना के बिना इन्हें नियम भार के साथ दिखाया गया है।',
      },
      none: {
        en: 'No strong emotional pressure tactics (fear, urgency, reward, threat, authority, or trust) were flagged.',
        ta: 'பயம், அவசரம், பரிசு அல்லது மிரட்டல் போன்ற உணர்ச்சி உத்திகள் காணப்படவில்லை.',
        hi: 'डर, जल्दबाजी, लालच या धमकी जैसी भावनात्मक रणनीतियां नहीं मिलीं।',
      },
    },
  };

  const factorOrder: RiskFactorKey[] = [
    'credential_request',
    'suspicious_payment',
    'urgency_pressure',
    'fake_claims',
    'unknown_sender',
    'emotional_manipulation',
  ];

  const factors: RiskFactorBreakdown[] = factorOrder.map((key) => {
    const meta = FACTOR_META[key];
    if (key === 'emotional_manipulation') {
      const detected = detectedEmotions.length > 0;
      return {
        key,
        label: meta.labels[explanationLanguage],
        status: detected ? 'detected' : 'not_detected',
        raw_points: 0,
        contribution_points: 0,
        max_points: meta.maxPoints,
        share_percent: 0,
        reason: detected
          ? `${factorReasons.emotional_manipulation.detected[explanationLanguage]} (${detectedEmotions.map((e) => e.category).join(', ')})`
          : factorReasons.emotional_manipulation.none[explanationLanguage],
        evidence: detectedEmotions.map((e) => e.snippet).filter(Boolean).slice(0, 3),
      };
    }

    const matched = buckets.get(key) || [];
    const pts = matched.reduce((sum, item) => sum + item.weight, 0);
    const isUnknownUncertain = key === 'unknown_sender' && matched.length === 0;
    const status: FactorStatus =
      matched.length > 0 ? 'detected' : isUnknownUncertain ? 'uncertain' : 'not_detected';

    return {
      key,
      label: meta.labels[explanationLanguage],
      status,
      raw_points: pts,
      contribution_points: pts,
      max_points: meta.maxPoints,
      share_percent: 0,
      reason:
        matched.length > 0
          ? factorReasons[key].detected[explanationLanguage]
          : isUnknownUncertain && factorReasons[key].uncertain
            ? factorReasons[key].uncertain![explanationLanguage]
            : factorReasons[key].none[explanationLanguage],
      evidence: matched.map((m) => m.snippet).filter(Boolean).slice(0, 3),
    };
  });

  const finalizedFactors = finalizeBreakdownShares(factors);
  const detectedFactors = finalizedFactors.filter((f) => f.status === 'detected');
  const risk_breakdown: RiskScoreExplanation = {
    overall_score: risk_score,
    risk_level,
    rationale: buildFactorRationale(
      explanationLanguage,
      risk_score,
      risk_level,
      detectedFactors,
      benignHits
    ),
    score_adjustments: adjustments,
    factors: finalizedFactors,
    detected_warnings: indicators.map((i) => `${i.label} (+${i.weight})`),
    uncertain_items: buildUncertaintyList(explanationLanguage, sourceMode),
  };

>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  const confidence: 'Low' | 'Medium' | 'High' =
    indicators.length >= 3 || (benignHits >= 2 && !hasHardAttackSignal)
      ? 'High'
      : indicators.length >= 1 || text.length >= 40
        ? 'Medium'
        : 'Low';

  const summaryMap: Record<RiskLevel, Record<LangCode, string>> = {
    HIGH: {
      en: `Multiple high-risk scam indicators (${indicators.length}) were detected, including manipulative wording or risky payment instructions.`,
      ta: `இந்த செய்தியில் ${indicators.length} அதிக ஆபத்து கொண்ட மோசடி அறிகுறிகளும் அழுத்தமான மொழிநடையும் கண்டறியப்பட்டுள்ளன.`,
      hi: `इस संदेश में ${indicators.length} उच्च जोखिम वाले धोखाधड़ी संकेत और दबाव डालने वाली भाषा पाई गई है।`,
    },
    MEDIUM: {
      en: `Some cautionary indicators (${indicators.length}) were found that merit independent verification before taking any action.`,
      ta: `நடவடிக்கை எடுக்கும் முன் தனிப்பட்ட முறையில் சரிபார்க்க வேண்டிய ${indicators.length} எச்சரிக்கை அறிகுறிகள் உள்ளன.`,
      hi: `कोई भी कदम उठाने से पहले अलग से पुष्टि करने योग्य ${indicators.length} सावधानी संकेत पाए गए हैं।`,
    },
    LOW: {
      en: benignHits > 0
        ? 'This message resembles a routine notification and includes standard safety language without suspicious demands.'
        : 'No strong fraud patterns were matched by the rule engine, though sender authenticity cannot be verified from text alone.',
      ta: 'இந்த செய்தியில் முக்கிய மோசடி அறிகுறிகள் இல்லை; இருப்பினும் அனுப்பியவரின் உண்மைத்தன்மையை உரையால் மட்டும் உறுதிப்படுத்த முடியாது.',
      hi: 'इस संदेश में कोई बड़े धोखाधड़ी पैटर्न नहीं मिले हैं, फिर भी केवल टेक्स्ट से भेजने वाले की पुष्टि नहीं की जा सकती।',
    },
  };

  const suspicious_statements = indicators
    .filter((i) => i.snippet)
    .slice(0, 6)
    .map((i) => i.snippet);

  const warning_signs =
    indicators.length > 0
      ? indicators.map((i) => i.label)
      : [
          explanationLanguage === 'ta'
            ? 'குறைந்த மதிப்பெண் அனுப்பியவரை உறுதிப்படுத்தாது.'
            : explanationLanguage === 'hi'
              ? 'कम स्कोर भेजने वाले की पहचान की पुष्टि नहीं करता।'
              : 'No high-risk keywords found; still verify the sender independently.',
        ];

  return {
    risk_score,
    risk_level,
    confidence,
    engine_mode: 'rule_fallback',
    summary: summaryMap[risk_level][explanationLanguage],
    detected_indicators: indicators.map((i) => i.label),
    indicator_details: indicators,
    emotional_tactics,
    scam_techniques: detectedEmotions.map((e) => e.category),
    suspicious_statements,
    warning_signs,
    recommendation: RECOMMENDATIONS[risk_level][explanationLanguage],
    uncertainty_note: UNCERTAINTY_NOTES[explanationLanguage],
<<<<<<< HEAD
=======
    risk_breakdown,
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
    input_language: detectedLang,
    explanation_language: explanationLanguage,
  };
}

export interface PaymentContextInput {
  amount: number;
  recipientType: 'individual' | 'merchant' | 'customer_care' | 'employer' | 'government' | 'family';
  purpose:
    | 'purchase'
    | 'bill_payment'
    | 'refund_claim'
    | 'kyc_update'
    | 'verification_fee'
    | 'prize_claim'
    | 'family_transfer'
    | 'investment'
    | 'other';
  source: 'official_app' | 'in_person' | 'sms' | 'whatsapp' | 'phone_call' | 'email' | 'social_media';
  isKnown: boolean;
  isUrgent: boolean;
  isPressured: boolean;
  involvesSensitiveHook: boolean;
  asksForPinOrQrToReceive?: boolean;
  asksToInstallApp?: boolean;
  notes?: string;
}

export function analyzePaymentContext(
  ctx: PaymentContextInput,
  explanationLanguage: LangCode = 'en'
): StructuredAnalysisResult {
  const indicators: AnalysisIndicator[] = [];
  let score = 0;

  const add = (
    id: string,
    weight: number,
    group: AnalysisIndicator['group'],
    labels: Record<LangCode, string>,
    snippet: string
  ) => {
    score += weight;
    indicators.push({ id, weight, group, label: labels[explanationLanguage], snippet });
  };

  if (!ctx.isKnown) {
    add(
      'unknown_recipient',
      18,
      'pretext',
      {
        en: 'Unknown recipient',
        ta: 'தெரியாத பெறுநர்',
        hi: 'अज्ञात प्राप्तकर्ता',
      },
      ctx.recipientType
    );
  }

  if (ctx.purpose === 'verification_fee' || ctx.purpose === 'kyc_update') {
    add(
      'fee_or_kyc_purpose',
      28,
      'payment',
      {
        en: 'Unusual payment purpose (verification fee or KYC)',
        ta: 'வழக்கத்திற்கு மாறான காரணம் (சரிபார்ப்பு கட்டணம் அல்லது KYC)',
        hi: 'असामान्य भुगतान उद्देश्य (वेरिफिकेशन फीस या केवाईसी)',
      },
      ctx.purpose
    );
  } else if (ctx.purpose === 'refund_claim' || ctx.purpose === 'prize_claim') {
    add(
      'refund_or_prize_purpose',
      26,
      'pretext',
      {
        en: 'Paying money out to receive a refund or prize',
        ta: 'ரீபண்ட் அல்லது பரிசு பெற பணம் செலுத்தும் கோரிக்கை',
        hi: 'रिफंड या इनाम पाने के लिए पैसे भेजने का अनुरोध',
      },
      ctx.purpose
    );
  } else if (ctx.purpose === 'investment') {
    add(
      'investment_risk',
      16,
      'pretext',
      {
        en: 'High-risk informal investment payment',
        ta: 'அதிக ஆபத்து கொண்ட முதலீட்டு கட்டணம்',
        hi: 'उच्च जोखिम वाला निवेश भुगतान',
      },
      ctx.purpose
    );
  }

  if (['whatsapp', 'sms', 'social_media', 'phone_call'].includes(ctx.source)) {
    add(
      'informal_source',
      14,
      'authority',
      {
        en: `Payment requested via ${ctx.source.replace('_', ' ')}`,
        ta: `${ctx.source.replace('_', ' ')} மூலம் பணக் கோரிக்கை`,
        hi: `${ctx.source.replace('_', ' ')} के माध्यम से भुगतान अनुरोध`,
      },
      ctx.source
    );
  }

  if (ctx.isUrgent) {
    add(
      'urgent_payment',
      14,
      'urgency',
      {
        en: 'Urgent payment pressure',
        ta: 'அவசர கட்டண அழுத்தம்',
        hi: 'तत्काल भुगतान का दबाव',
      },
      'Urgent deadline'
    );
  }

  if (ctx.isPressured) {
    add(
      'emotional_pressure',
      18,
      'urgency',
      {
        en: 'Caller or sender is pressuring you emotionally',
        ta: 'மன அழுத்தம் கொடுத்து பணம் செலுத்த தூண்டுதல்',
        hi: 'भावनात्मक दबाव डालकर भुगतान कराया जा रहा है',
      },
      'Emotional pressure'
    );
  }

  if (ctx.involvesSensitiveHook) {
    add(
      'sensitive_hook',
      18,
      'pretext',
      {
        en: 'Involves KYC, refund, prize, or account verification',
        ta: 'KYC, ரீபண்ட், பரிசு அல்லது சரிபார்ப்பு தொடர்பான கோரிக்கை',
        hi: 'केवाईसी, रिफंड, इनाम या वेरिफिकेशन से जुड़ा मामला',
      },
      'KYC / Refund / Prize'
    );
  }

  if (ctx.asksForPinOrQrToReceive) {
    add(
      'pin_qr_trap',
      30,
      'payment',
      {
        en: 'Asked to enter UPI PIN or scan QR to receive money',
        ta: 'பணம் பெற UPI பின் அல்லது QR ஸ்கேன் செய்யக் கோரல்',
        hi: 'पैसे प्राप्त करने के लिए यूपीआई पिन या QR स्कैन करने की मांग',
      },
      'QR / PIN to receive'
    );
  }

  if (ctx.asksToInstallApp) {
    add(
      'remote_app',
      30,
      'credential',
      {
        en: 'Asked to install an unknown or screen-sharing app',
        ta: 'தெரியாத அல்லது ஸ்கிரீன்-ஷேர் செயலி நிறுவக் கோரல்',
        hi: 'अज्ञात या स्क्रीन-शेयरिंग ऐप इंस्टॉल करने की मांग',
      },
      'Remote app install'
    );
  }

  if (ctx.amount >= 25000 && !ctx.isKnown) {
    add(
      'high_amount_unknown',
      14,
      'payment',
      {
        en: 'High payment amount to an unknown recipient',
        ta: 'தெரியாதவருக்கு அதிக தொகை அனுப்பும் முயற்சி',
        hi: 'अज्ञात प्राप्तकर्ता को बड़ी राशि का भुगतान',
      },
      `INR ${ctx.amount}`
    );
  } else if (ctx.amount >= 5000 && !ctx.isKnown && ctx.isUrgent) {
    add(
      'mid_amount_urgent',
      8,
      'payment',
      {
        en: 'Notable amount requested urgently by an unknown contact',
        ta: 'தெரியாதவரால் அவசரமாக கேட்கப்படும் கணிசமான தொகை',
        hi: 'अज्ञात व्यक्ति द्वारा तत्काल मांगी गई बड़ी राशि',
      },
      `INR ${ctx.amount}`
    );
  }

<<<<<<< HEAD
  if (ctx.notes && ctx.notes.trim().length > 5) {
    const textResult = analyzeTextRules(ctx.notes, undefined, explanationLanguage);
    if (textResult.risk_score >= 45) {
      score = Math.max(score, Math.round(score * 0.65 + textResult.risk_score * 0.55));
=======
  const ctxAdjustments: RiskScoreAdjustment[] = [];
  if (ctx.notes && ctx.notes.trim().length > 5) {
    const textResult = analyzeTextRules(ctx.notes, undefined, explanationLanguage);
    if (textResult.risk_score >= 45) {
      const before = score;
      score = Math.max(score, Math.round(score * 0.65 + textResult.risk_score * 0.55));
      if (score !== before) {
        ctxAdjustments.push({
          id: 'notes_text_analysis',
          label:
            explanationLanguage === 'ta'
              ? 'கூடுதல் குறிப்பு உரை பகுப்பாய்வு சரிசெய்தல்'
              : explanationLanguage === 'hi'
                ? 'अतिरिक्त नोट्स टेक्स्ट विश्लेषण समायोजन'
                : 'Additional notes text-analysis blend',
          points: Math.round(score - before),
        });
      }
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
      for (const extra of textResult.indicator_details.slice(0, 3)) {
        if (!indicators.some((i) => i.id === extra.id)) {
          indicators.push(extra);
        }
      }
    }
  }

<<<<<<< HEAD
  if (ctx.isKnown && ctx.source === 'in_person' && !ctx.isPressured && !ctx.asksForPinOrQrToReceive && !ctx.asksToInstallApp) {
    score = Math.min(score, 18);
  }

  const risk_score = Math.max(4, Math.min(99, Math.round(score || 10)));
=======
  if (
    ctx.isKnown &&
    ctx.source === 'in_person' &&
    !ctx.isPressured &&
    !ctx.asksForPinOrQrToReceive &&
    !ctx.asksToInstallApp
  ) {
    const before = score;
    score = Math.min(score, 18);
    if (score !== before) {
      ctxAdjustments.push({
        id: 'in_person_known_cap',
        label:
          explanationLanguage === 'ta'
            ? 'நேரில் அறிமுகமான பெறுநர் வரம்பு'
            : explanationLanguage === 'hi'
              ? 'व्यक्तिगत रूप से ज्ञात प्राप्तकर्ता सीमा'
              : 'In-person known-recipient adjustment',
        points: Math.round(score - before),
      });
    }
  }

  if (score === 0) {
    score = 10;
    ctxAdjustments.push({
      id: 'baseline_uncertainty',
      label:
        explanationLanguage === 'ta'
          ? 'அடிப்படை சரிபார்க்கப்படாத நிச்சயமற்ற நிலை'
          : explanationLanguage === 'hi'
            ? 'आधारभूत असत्यापित अनिश्चितता स्कोर'
            : 'Unverified baseline (cannot guarantee 0% risk)',
      points: 10,
    });
  }

  const unclamped = Math.round(score);
  const risk_score = Math.max(4, Math.min(99, unclamped));
  if (risk_score !== unclamped) {
    ctxAdjustments.push({
      id: 'score_clamp',
      label:
        explanationLanguage === 'ta'
          ? 'மதிப்பெண் வரம்பு (4–99)'
          : explanationLanguage === 'hi'
            ? 'स्कोर सीमा समायोजन (4–99)'
            : 'Scale ceiling adjustment (4–99)',
      points: risk_score - unclamped,
    });
  }

>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  const risk_level: RiskLevel =
    risk_score >= 68 ? 'HIGH' : risk_score >= 34 ? 'MEDIUM' : 'LOW';

  const emotional_tactics: EmotionalTacticResult[] = [
    {
      category: 'Urgency',
      detected: ctx.isUrgent,
      snippet: ctx.isUrgent ? 'Payment marked urgent' : '',
      explanation: EMOTION_DEFS[1].explanation[explanationLanguage],
      whySuspicious: EMOTION_DEFS[1].whySuspicious[explanationLanguage],
    },
    {
      category: 'Fear',
      detected: ctx.isPressured || ctx.purpose === 'kyc_update',
      snippet: ctx.isPressured ? 'Pressure reported during request' : ctx.purpose === 'kyc_update' ? 'KYC pretext' : '',
      explanation: EMOTION_DEFS[0].explanation[explanationLanguage],
      whySuspicious: EMOTION_DEFS[0].whySuspicious[explanationLanguage],
    },
    {
      category: 'Reward',
      detected: ctx.purpose === 'prize_claim' || ctx.purpose === 'investment',
      snippet: ctx.purpose,
      explanation: EMOTION_DEFS[2].explanation[explanationLanguage],
      whySuspicious: EMOTION_DEFS[2].whySuspicious[explanationLanguage],
    },
    {
      category: 'Authority',
      detected: ctx.recipientType === 'customer_care' || ctx.recipientType === 'government',
      snippet: ctx.recipientType,
      explanation: EMOTION_DEFS[3].explanation[explanationLanguage],
      whySuspicious: EMOTION_DEFS[3].whySuspicious[explanationLanguage],
    },
    {
      category: 'Trust',
      detected: !ctx.isKnown && ctx.source === 'whatsapp',
      snippet: !ctx.isKnown ? 'Unverified sender on WhatsApp' : '',
      explanation: EMOTION_DEFS[4].explanation[explanationLanguage],
      whySuspicious: EMOTION_DEFS[4].whySuspicious[explanationLanguage],
    },
    {
      category: 'Threat',
      detected: ctx.isPressured && ctx.isUrgent,
      snippet: ctx.isPressured && ctx.isUrgent ? 'Combined urgency and pressure' : '',
      explanation: EMOTION_DEFS[5].explanation[explanationLanguage],
      whySuspicious: EMOTION_DEFS[5].whySuspicious[explanationLanguage],
    },
  ];

<<<<<<< HEAD
=======
  // Reconcile the direct contextual indicators (excluding extra note snippets already blended into notes_text_analysis).
  const directCtxIds = new Set([
    'unknown_recipient',
    'fee_or_kyc_purpose',
    'refund_or_prize_purpose',
    'investment_risk',
    'informal_source',
    'urgent_payment',
    'emotional_pressure',
    'sensitive_hook',
    'pin_qr_trap',
    'remote_app',
    'high_amount_unknown',
    'mid_amount_urgent',
  ]);
  const ctxBuckets = new Map<RiskFactorKey, AnalysisIndicator[]>();
  const ctxExtraEvidence = new Map<RiskFactorKey, string[]>();
  for (const key of Object.keys(FACTOR_META) as RiskFactorKey[]) {
    ctxBuckets.set(key, []);
    ctxExtraEvidence.set(key, []);
  }
  for (const ind of indicators) {
    const k = ruleIdToFactor(ind.id);
    if (directCtxIds.has(ind.id)) {
      ctxBuckets.get(k)!.push(ind);
    } else {
      ctxExtraEvidence.get(k)!.push(ind.snippet || ind.label);
    }
  }

  const detectedCtxEmotions = emotional_tactics.filter((t) => t.detected);
  const ctxFactorOrder: RiskFactorKey[] = [
    'credential_request',
    'suspicious_payment',
    'urgency_pressure',
    'fake_claims',
    'unknown_sender',
    'emotional_manipulation',
  ];

  const ctxFactors: RiskFactorBreakdown[] = ctxFactorOrder.map((key) => {
    const meta = FACTOR_META[key];
    if (key === 'emotional_manipulation') {
      const detected = detectedCtxEmotions.length > 0;
      return {
        key,
        label: meta.labels[explanationLanguage],
        status: detected ? 'detected' : 'not_detected',
        raw_points: 0,
        contribution_points: 0,
        max_points: meta.maxPoints,
        share_percent: 0,
        reason: detected
          ? (explanationLanguage === 'ta'
              ? `உளவியல் அழுத்த அறிகுறிகள்: ${detectedCtxEmotions.map((e) => e.category).join(', ')} (இரட்டைக் கணக்கீடு இன்றி காட்டப்படுகிறது).`
              : explanationLanguage === 'hi'
                ? `मनोवैज्ञानिक दबाव संकेत: ${detectedCtxEmotions.map((e) => e.category).join(', ')} (दोहरी गणना के बिना दिखाया गया)।`
                : `Contextual pressure cues detected (${detectedCtxEmotions.map((e) => e.category).join(', ')}). Displayed separately to avoid double-counting.`)
          : (explanationLanguage === 'ta'
              ? 'உளவியல் அழுத்த அறிகுறிகள் இல்லை.'
              : explanationLanguage === 'hi'
                ? 'कोई भावनात्मक दबाव संकेत नहीं मिला।'
                : 'No emotional manipulation cues flagged from the selected context.'),
        evidence: detectedCtxEmotions.map((e) => e.snippet).filter(Boolean).slice(0, 3),
      };
    }

    const matched = ctxBuckets.get(key) || [];
    const extras = ctxExtraEvidence.get(key) || [];
    const pts = matched.reduce((sum, item) => sum + item.weight, 0);
    const isUnknownUncertain = key === 'unknown_sender' && matched.length === 0 && ctx.isKnown;
    const status: FactorStatus =
      matched.length > 0 || extras.length > 0
        ? 'detected'
        : isUnknownUncertain
          ? 'uncertain'
          : 'not_detected';

    const reasonText =
      matched.length > 0
        ? matched.map((m) => m.label).join(' · ')
        : extras.length > 0
          ? extras.join(' · ')
          : isUnknownUncertain
            ? (explanationLanguage === 'ta'
                ? 'தெரிந்த பெறுநர் என நீங்கள் குறிப்பிட்டுள்ளீர்கள்; ஆனால் வங்கி கணக்கு உரிமையை சரிபார்க்க முடியாது.'
                : explanationLanguage === 'hi'
                  ? 'आपने इसे ज्ञात प्राप्तकर्ता बताया है; फिर भी वास्तविक बैंक खाता सत्यापित नहीं किया जा सकता।'
                  : 'Marked as known by you, though real bank account ownership cannot be independently verified.')
            : (explanationLanguage === 'ta'
                ? 'இந்தக் காரணியில் ஆபத்து அறிகுறி இல்லை.'
                : explanationLanguage === 'hi'
                  ? 'इस कारक में कोई जोखिम संकेत नहीं मिला।'
                  : 'No risk signal reported for this factor.');

    return {
      key,
      label: meta.labels[explanationLanguage],
      status,
      raw_points: pts,
      contribution_points: pts,
      max_points: meta.maxPoints,
      share_percent: 0,
      reason: reasonText,
      evidence: [...matched.map((m) => m.snippet), ...extras].filter(Boolean).slice(0, 3),
    };
  });

  const finalizedCtxFactors = finalizeBreakdownShares(ctxFactors);
  const risk_breakdown: RiskScoreExplanation = {
    overall_score: risk_score,
    risk_level,
    rationale: buildFactorRationale(
      explanationLanguage,
      risk_score,
      risk_level,
      finalizedCtxFactors.filter((f) => f.status === 'detected'),
      ctx.isKnown && ctx.source === 'in_person' ? 1 : 0
    ),
    score_adjustments: ctxAdjustments,
    factors: finalizedCtxFactors,
    detected_warnings: indicators.map((i) =>
      directCtxIds.has(i.id) ? `${i.label} (+${i.weight})` : i.label
    ),
    uncertain_items: buildUncertaintyList(explanationLanguage, 'payment_context', ctx.isKnown),
  };

>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
  const summaryMap: Record<RiskLevel, Record<LangCode, string>> = {
    HIGH: {
      en: `This payment situation combines ${indicators.length} critical contextual risk factors. Sending money right now carries significant fraud risk.`,
      ta: `இந்த கட்டணச் சூழ்நிலையில் ${indicators.length} முக்கிய ஆபத்து காரணிகள் உள்ளன. இப்போது பணம் அனுப்புவது அதிக மோசடி அபாயம் கொண்டது.`,
      hi: `इस भुगतान स्थिति में ${indicators.length} गंभीर जोखिम कारक मौजूद हैं। अभी पैसे भेजना बड़ा धोखाधड़ी जोखिम हो सकता है।`,
    },
    MEDIUM: {
      en: `This payment scenario shows ${indicators.length} warning signals that warrant independent confirmation before approving.`,
      ta: `பணம் அனுப்பும் முன் தனிப்பட்ட உறுதிப்படுத்தல் தேவைப்படும் ${indicators.length} எச்சரிக்கை அறிகுறிகள் உள்ளன.`,
      hi: `इस भुगतान स्थिति में ${indicators.length} चेतावनी संकेत हैं जिन्हें पैसे भेजने से पहले जांचना जरूरी है।`,
    },
    LOW: {
      en: 'Few contextual risk signals were flagged. Still verify the exact UPI account name and amount inside your app before paying.',
      ta: 'குறைந்த சூழ்நிலை ஆபத்து அறிகுறிகள் மட்டுமே கண்டறியப்பட்டன. இருப்பினும் செயலியில் பெயர் மற்றும் தொகையைச் சரிபார்க்கவும்.',
      hi: 'इस स्थिति में कम जोखिम संकेत मिले हैं। फिर भी भुगतान से पहले ऐप में प्राप्तकर्ता का नाम और राशि जांचें।',
    },
  };

  return {
    risk_score,
    risk_level,
    confidence: indicators.length >= 3 ? 'High' : indicators.length >= 1 ? 'Medium' : 'Low',
    engine_mode: 'rule_fallback',
    summary: summaryMap[risk_level][explanationLanguage],
    detected_indicators: indicators.map((i) => i.label),
    indicator_details: indicators,
    emotional_tactics,
    scam_techniques: emotional_tactics.filter((t) => t.detected).map((t) => t.category),
    suspicious_statements: indicators.map((i) => `${i.label}: ${i.snippet}`).slice(0, 6),
    warning_signs: indicators.length > 0 ? indicators.map((i) => i.label) : [UNCERTAINTY_NOTES[explanationLanguage]],
    recommendation: RECOMMENDATIONS[risk_level][explanationLanguage],
    uncertainty_note: UNCERTAINTY_NOTES[explanationLanguage],
<<<<<<< HEAD
=======
    risk_breakdown,
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
    input_language: ctx.notes ? detectLanguage(ctx.notes) : 'en',
    explanation_language: explanationLanguage,
  };
}
