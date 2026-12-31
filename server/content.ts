import type { LangCode } from './analyzer.ts';

export interface DemoMessage {
  id: string;
  label: string;
  category: 'scam' | 'legitimate';
  language: LangCode;
  scamType: string;
  text: string;
}

// All examples are strictly fictional demonstration samples.
export const DEMO_MESSAGES: DemoMessage[] = [
  {
    id: 'demo-msg-1',
    label: 'Fake KYC Suspension SMS',
    category: 'scam',
    language: 'en',
    scamType: 'Fake KYC',
    text: 'URGENT: Your bank account will be blocked in 15 minutes because your KYC is expired. Click http://kyc-update-alert.example/verify and share your OTP immediately to reactivate.',
  },
  {
    id: 'demo-msg-2',
    label: 'QR Code Refund Trap',
    category: 'scam',
    language: 'en',
    scamType: 'QR-Code Scam',
    text: 'Hello seller, I am sending your Rs. 4,200 advance refund now. Scan this QR code in your UPI app and enter your UPI PIN to receive the amount directly.',
  },
  {
    id: 'demo-msg-3',
    label: 'OTP Theft Bank Call Follow-up',
    category: 'scam',
    language: 'en',
    scamType: 'OTP Theft',
    text: 'Dear customer, unauthorized login attempt detected from RBI compliance desk. Share the 6-digit OTP sent to your phone right now to cancel the transaction.',
  },
  {
    id: 'demo-msg-4',
    label: 'Fake Electricity Disconnection',
    category: 'scam',
    language: 'en',
    scamType: 'Fake Customer Care',
    text: 'FINAL WARNING: Your electricity power will be disconnected tonight at 9:30 PM due to unpaid bill. Call our customer care officer urgently and install QuickSupport app to verify.',
  },
  {
    id: 'demo-msg-5',
    label: 'Lottery Prize Processing Fee',
    category: 'scam',
    language: 'en',
    scamType: 'Prize Scam',
    text: 'Congratulations! You won Rs. 25,000 lucky draw cashback reward. Pay Rs. 199 verification fee before midnight to unlock your prize voucher at http://bit.ly/claim-prize-demo.',
  },
  {
    id: 'demo-msg-6',
    label: 'Remote Access Screen-Share Scam',
    category: 'scam',
    language: 'en',
    scamType: 'Fake Customer Care',
    text: 'Sir, your failed UPI refund is pending. Please download AnyDesk from the app store and share the 9-digit screen code with our official helpline officer.',
  },
  {
    id: 'demo-msg-7',
    label: 'Job Registration Upfront Fee',
    category: 'scam',
    language: 'en',
    scamType: 'Job Scam',
    text: 'Work from home opportunity! Earn Rs. 3,500 per day rating products. Pay Rs. 499 registration fee urgently via this UPI collect request to reserve your slot.',
  },
  {
    id: 'demo-msg-8',
    label: 'Tamil Fake KYC Threat',
    category: 'scam',
    language: 'ta',
    scamType: 'Fake KYC',
    text: 'அவசரம்: உங்கள் கே.ஒய்.சி (KYC) காலாவதி ஆகிவிட்டது. 15 நிமிடங்களில் உங்கள் வங்கி கணக்கு முடக்கப்படும். உடனடியாக http://kyc-bank.example இணைப்பை திறந்து ஓடிபி (OTP) பகிரவும்.',
  },
  {
    id: 'demo-msg-9',
    label: 'Hindi QR Refund Scam',
    category: 'scam',
    language: 'hi',
    scamType: 'QR-Code Scam',
    text: 'नमस्ते, आपका 3,500 रुपये का रिफंड लंबित है। तुरंत पैसा प्राप्त करने के लिए यह क्यूआर (QR) कोड स्कैन करें और अपना यूपीआई पिन दर्ज करें।',
  },
  {
    id: 'demo-msg-10',
    label: 'Collect Request Verification Trap',
    category: 'scam',
    language: 'en',
    scamType: 'Collect Request',
    text: 'To receive your pending Rs. 1,800 cashback bonus, please approve the payment collect request sent to your UPI app immediately.',
  },
  {
    id: 'demo-msg-11',
    label: 'Legitimate Bank Debit Alert',
    category: 'legitimate',
    language: 'en',
    scamType: 'Legitimate',
    text: 'Alert: Rs. 540.00 debited from A/c XX4821 via UPI to FreshBasket Grocery on 28-Dec. Available balance Rs. 18,420.50. Never share OTP or PIN with anyone.',
  },
  {
    id: 'demo-msg-12',
    label: 'Legitimate Salary Credit Notice',
    category: 'legitimate',
    language: 'en',
    scamType: 'Legitimate',
    text: 'Your A/c XX4821 has been credited with Rs. 42,000.00 on 27-Dec by NEFT salary transfer. Avl. Bal: Rs. 60,420.50. Check your official bank app for statement details.',
  },
  {
    id: 'demo-msg-13',
    label: 'Legitimate Utility Due Reminder',
    category: 'legitimate',
    language: 'en',
    scamType: 'Legitimate',
    text: 'Monthly electricity bill of Rs. 1,280 for Service 0421-XXXX is due on 15 Jan. Please pay through your authorized utility app or nearest service center.',
  },
  {
    id: 'demo-msg-14',
    label: 'Tamil Legitimate Payment Alert',
    category: 'legitimate',
    language: 'ta',
    scamType: 'Legitimate',
    text: 'தகவல்: உங்கள் வங்கி கணக்கு XX4821 இல் இருந்து ரூ.320 UPI மூலம் அனுப்பப்பட்டது. ஓடிபி அல்லது பின் எண்ணை யாரிடமும் பகிர வேண்டாம்.',
  },
  {
    id: 'demo-msg-15',
    label: 'Hindi Legitimate Debit Alert',
    category: 'legitimate',
    language: 'hi',
    scamType: 'Legitimate',
    text: 'सूचना: आपके खाते XX4821 से 750 रुपये UPI द्वारा डेबिट हुए। अपना ओटीपी या पिन किसी से साझा न करें।',
  },
  {
    id: 'demo-msg-16',
    label: 'Digital Arrest Police Threat',
    category: 'scam',
    language: 'en',
    scamType: 'Digital Arrest',
    text: 'URGENT NOTICE: Cyber Crime cell has linked your Aadhaar to a money-laundering parcel. Stay on this video call and transfer Rs. 15,000 refundable verification deposit immediately or an arrest warrant will be issued.',
  },
  {
    id: 'demo-msg-17',
    label: 'Fake Courier Customs Fee',
    category: 'scam',
    language: 'en',
    scamType: 'Courier Scam',
    text: 'IndiaPost Alert: Your international parcel is held at customs clearance. Pay Rs. 420 re-delivery fee within 2 hours at http://parcel-release-demo.example or it will be returned to sender.',
  },
  {
    id: 'demo-msg-18',
    label: 'Second-Hand Buyer QR Trap',
    category: 'scam',
    language: 'en',
    scamType: 'QR-Code Scam',
    text: 'Hi, I am an Army officer posted nearby and want to buy your sofa at full price right now. I am sending a Rs. 8,500 QR code—just scan and enter your UPI PIN to receive the advance payment.',
  },
  {
    id: 'demo-msg-19',
    label: 'Tamil Digital Arrest Warning',
    category: 'scam',
    language: 'ta',
    scamType: 'Digital Arrest',
    text: 'அவசர அறிவிப்பு: உங்கள் சிம் கார்டு மற்றும் வங்கி கணக்கு 2 மணி நேரத்தில் முடக்கப்படும். உடனடியாக காவல்துறை சரிபார்ப்பு கட்டணமாக ரூ.5,000 செலுத்தி OTP பகிரவும்.',
  },
  {
    id: 'demo-msg-20',
    label: 'Hindi Part-Time Review Task',
    category: 'scam',
    language: 'hi',
    scamType: 'Job Scam',
    text: 'बधाई हो! घर बैठे वीडियो लाइक करके रोज़ 4,000 रुपये कमाएँ। तुरंत अपना स्लॉट पक्का करने के लिए अभी 999 रुपये का UPI भुगतान स्वीकृत करें।',
  },
  {
    id: 'demo-msg-21',
    label: 'Legitimate Merchant Refund Notice',
    category: 'legitimate',
    language: 'en',
    scamType: 'Legitimate',
    text: 'Your refund of Rs. 699.00 for Order #ORD-88412 has been initiated to your original UPI account and will reflect in 3-5 business days. No action, link, or UPI PIN is required.',
  },
];

export interface LocalizedText {
  en: string;
  ta: string;
  hi: string;
}

export interface ScamPatternItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  howItWorks: LocalizedText;
  warningSigns: Record<LangCode, string[]>;
  example: string;
  preventionTips: Record<LangCode, string[]>;
}

export const SCAM_PATTERNS: ScamPatternItem[] = [
  {
    id: 'fake-kyc',
    title: { en: 'Fake KYC Scams', ta: 'போலி KYC மோசடி', hi: 'फर्जी केवाईसी धोखाधड़ी' },
    description: {
      en: 'Fraudsters send urgent SMS or WhatsApp warnings claiming your bank account will be frozen unless you update KYC through a link.',
      ta: 'இணைப்பு மூலம் KYC புதுப்பிக்காவிட்டால் வங்கி கணக்கு முடக்கப்படும் என மோசடியாளர்கள் அச்சுறுத்துகிறார்கள்.',
      hi: 'धोखेबाज लिंक के जरिए केवाईसी अपडेट न करने पर खाता बंद होने की झूठी चेतावनी भेजते हैं।',
    },
    howItWorks: {
      en: 'Victims tap a lookalike link, enter netbanking credentials or OTPs, or install a screen-sharing app that exposes live banking sessions.',
      ta: 'போலி இணைப்பைத் திறந்து OTP அல்லது வங்கி விவரங்களை உள்ளிட வைக்கின்றனர்.',
      hi: 'पीड़ित नकली लिंक पर क्लिक करके ओटीपी या बैंकिंग विवरण साझा कर देते हैं।',
    },
    warningSigns: {
      en: ['Artificial 15-minute or 24-hour lockout deadline', 'Shortened or misspelled bank web link', 'Requests OTP or PIN via SMS reply'],
      ta: ['15 நிமிடங்களில் கணக்கு முடக்கம் என்ற அச்சுறுத்தல்', 'சந்தேகத்திற்குரிய சுருக்கப்பட்ட இணைப்பு', 'OTP அல்லது PIN கேட்பது'],
      hi: ['कुछ मिनटों में खाता बंद करने की धमकी', 'असली जैसा दिखने वाला नकली लिंक', 'ओटीपी या पिन की मांग'],
    },
    example: 'Fictional: "KYC expired! Account blocked in 10 mins. Update at http://bank-kyc.example"',
    preventionTips: {
      en: ['Complete KYC only inside your official bank app or branch.', 'Never click unsolicited KYC links.'],
      ta: ['அதிகாரப்பூர்வ வங்கி செயலி அல்லது கிளையில் மட்டுமே KYC புதுப்பிக்கவும்.', 'தெரியாத இணைப்புகளைத் திறக்க வேண்டாம்.'],
      hi: ['केवाईसी केवल आधिकारिक बैंक ऐप या शाखा में ही पूरा करें।', 'अज्ञात लिंक पर क्लिक न करें।'],
    },
  },
  {
    id: 'qr-code',
    title: { en: 'QR-Code Scams', ta: 'QR குறியீடு மோசடி', hi: 'QR कोड धोखाधड़ी' },
    description: {
      en: 'Scammers pretend to send a refund or marketplace payment and ask you to scan a QR code to "receive" the money.',
      ta: 'பணம் திருப்பி அனுப்புவதாகக் கூறி QR குறியீட்டை ஸ்கேன் செய்யச் சொல்லி பணம் பறிக்கிறார்கள்.',
      hi: 'रिफंड या भुगतान भेजने का बहाना बनाकर पैसे "प्राप्त" करने के लिए QR स्कैन करवाते हैं।',
    },
    howItWorks: {
      en: 'Scanning a payment QR and entering your UPI PIN always authorizes money leaving your account — never money arriving.',
      ta: 'QR ஸ்கேன் செய்து UPI பின் உள்ளிட்டால் பணம் உங்கள் கணக்கிலிருந்து வெளியே செல்லும்.',
      hi: 'QR स्कैन करके यूपीआई पिन डालने से पैसा हमेशा आपके खाते से कटता है, आता नहीं।',
    },
    warningSigns: {
      en: ['Asked to scan QR to receive money', 'Prompted to enter UPI PIN for a refund'],
      ta: ['பணம் பெற QR ஸ்கேன் செய்யச் சொல்வது', 'ரீபண்ட் பெற UPI பின் கேட்பது'],
      hi: ['पैसे पाने के लिए QR स्कैन करने को कहना', 'रिफंड के लिए यूपीआई पिन मांगना'],
    },
    example: 'Fictional: "Scan this QR code and enter PIN to receive your Rs. 3,000 refund."',
    preventionTips: {
      en: ['Remember: UPI PIN is only required to SEND money.', 'Decline QR codes sent by strangers claiming to pay you.'],
      ta: ['UPI பின் பணம் அனுப்ப மட்டுமே தேவை என்பதை நினைவில் கொள்ளுங்கள்.', 'தெரியாதவர்கள் அனுப்பும் QR குறியீடுகளைத் தவிர்க்கவும்.'],
      hi: ['याद रखें: यूपीआई पिन केवल पैसे भेजने के लिए होता है।', 'अजनबियों के भेजे QR कोड को स्कैन न करें।'],
    },
  },
  {
    id: 'otp-theft',
    title: { en: 'OTP Theft', ta: 'OTP திருட்டு', hi: 'ओटीपी चोरी' },
    description: {
      en: 'Callers pose as bank fraud officers claiming they need a one-time password to cancel a suspicious transaction.',
      ta: 'சந்தேகத்திற்குரிய பரிவர்த்தனையை ரத்து செய்ய OTP தேவை என வங்கி அதிகாரிகள் போல் பேசி ஏமாற்றுகிறார்கள்.',
      hi: 'फर्जी अधिकारी संदिग्ध लेनदेन रोकने के बहाने ओटीपी मांगते हैं।',
    },
    howItWorks: {
      en: 'The OTP actually authorizes a real debit or SIM/device takeover initiated by the scammer.',
      ta: 'நீங்கள் பகிரும் OTP உண்மையான பண பரிவர்த்தனைக்கு அனுமதி அளிக்கிறது.',
      hi: 'आपका बताया गया ओटीपी असल में आपके खाते से पैसे निकालने की अनुमति देता है।',
    },
    warningSigns: {
      en: ['Caller knows partial details to build authority', 'Pressures you to read the code out loud immediately'],
      ta: ['சில தகவல்களைச் சொல்லி நம்பிக்கையை உருவாக்குவது', 'உடனடியாக OTP வாசிக்க அழுத்தம் கொடுப்பது'],
      hi: ['आधी जानकारी बताकर भरोसा जीतना', 'तुरंत ओटीपी बताने का दबाव डालना'],
    },
    example: 'Fictional: "Read the 6-digit OTP to block the Rs. 15,000 fraud charge."',
    preventionTips: {
      en: ['Never share any OTP with callers, even if they claim to be bank staff.', 'Hang up and dial the number on the back of your card.'],
      ta: ['எந்தச் சூழலிலும் OTP எண்களை தொலைபேசியில் பகிர வேண்டாம்.', 'உங்கள் அட்டையில் உள்ள எண்ணிற்கு நீங்களே அழைக்கவும்.'],
      hi: ['किसी भी कॉलर के साथ ओटीपी साझा न करें।', 'कॉल काटकर अपने कार्ड के पीछे दिए नंबर पर कॉल करें।'],
    },
  },
  {
    id: 'fake-care',
    title: { en: 'Fake Customer-Care Scams', ta: 'போலி வாடிக்கையாளர் சேவை', hi: 'फर्जी कस्टमर केयर धोखाधड़ी' },
    description: {
      en: 'Fake helpline numbers placed on search ads or social media impersonate banks, airlines, and delivery apps.',
      ta: 'தேடல் விளம்பரங்கள் அல்லது சமூக ஊடகங்களில் போலி உதவி எண்களை வெளியிட்டு ஏமாற்றுகிறார்கள்.',
      hi: 'सर्च विज्ञापन या सोशल मीडिया पर बैंक या कंपनियों के नकली हेल्पलाइन नंबर डाले जाते हैं।',
    },
    howItWorks: {
      en: 'When victims call for help, the operator asks them to install remote-access software or submit a Rs. 1–10 verification transfer.',
      ta: 'உதவிக்கு அழைப்பவர்களிடம் ரிமோட் ஆப் நிறுவ அல்லது சிறிய கட்டணம் செலுத்த சொல்கிறார்கள்.',
      hi: 'कॉल करने पर रिमोट ऐप इंस्टॉल करने या छोटा वेरिफिकेशन ट्रांसफर करने को कहा जाता है।',
    },
    warningSigns: {
      en: ['Personal mobile number instead of verified toll-free line', 'Asks to install AnyDesk or screen-sharing app'],
      ta: ['அதிகாரப்பூர்வமற்ற தனிப்பட்ட மொபைல் எண்', 'AnyDesk போன்ற ஆப் நிறுவச் சொல்வது'],
      hi: ['आधिकारिक नंबर की बजाय व्यक्तिगत मोबाइल नंबर', 'AnyDesk जैसा ऐप डाउनलोड करने को कहना'],
    },
    example: 'Fictional: "Refund support: install QuickSupport and share the session ID."',
    preventionTips: {
      en: ['Find support numbers only inside the official app or website.', 'Never allow remote access during a financial call.'],
      ta: ['அதிகாரப்பூர்வ செயலியில் மட்டுமே உதவி எண்ணைத் தேடுங்கள்.', 'ரிமோட் அணுகலை ஒருபோதும் வழங்காதீர்கள்.'],
      hi: ['हेल्पलाइन नंबर केवल आधिकारिक ऐप या वेबसाइट से ही लें।', 'किसी को भी रिमोट एक्सेस न दें।'],
    },
  },
  {
    id: 'phishing-links',
    title: { en: 'Phishing Links', ta: 'ஃபிஷிங் இணைப்புகள்', hi: 'फिशिंग लिंक' },
    description: {
      en: 'Fraudulent web pages mimic bank portals, courier sites, or tax portals to harvest credentials and UPI approvals.',
      ta: 'வங்கி அல்லது தபால் இணையதளங்களைப் போலவே உருவாக்கப்பட்ட போலி பக்கங்கள் மூலம் தகவல் திருடுகிறார்கள்.',
      hi: 'बैंक या डिलीवरी पोर्टल जैसी दिखने वाली नकली वेबसाइटों के जरिए जानकारी चुराई जाती है।',
    },
    howItWorks: {
      en: 'Shortened or lookalike URLs hide the real domain name while creating urgency around a parcel, bill, or reward.',
      ta: 'சுருக்கப்பட்ட இணைப்புகள் உண்மையான முகவரியை மறைத்து உங்களை போலி தளத்திற்கு அழைத்துச் செல்கின்றன.',
      hi: 'छोटे या नकली लिंक असली डोमेन छुपाकर आपको फर्जी पेज पर ले जाते हैं।',
    },
    warningSigns: {
      en: ['Unusual domain endings (.xyz, .shop, .top)', 'Shortened URLs from unknown SMS senders'],
      ta: ['வித்தியாசமான டொமைன் பெயர்கள் (.xyz, .top)', 'தெரியாத எண்களில் இருந்து வரும் சுருக்கப்பட்ட இணைப்பு'],
      hi: ['अजीब डोमेन नाम (.xyz, .top)', 'अज्ञात नंबर से आए छोटे लिंक'],
    },
    example: 'Fictional: "Parcel held at customs. Pay Rs. 25 at http://bit.ly/demo-parcel"',
    preventionTips: {
      en: ['Type official URLs directly or open the saved app instead of tapping links.', 'Inspect spelling carefully before signing in.'],
      ta: ['இணைப்பைத் தொடாமல் அதிகாரப்பூர்வ செயலியை நேரடியாகத் திறக்கவும்.', 'இணையதள பெயரின் எழுத்துப்பிழையைச் சரிபார்க்கவும்.'],
      hi: ['लिंक पर क्लिक करने के बजाय सीधे आधिकारिक ऐप खोलें।', 'वेबसाइट के पते की स्पेलिंग ध्यान से जांचें।'],
    },
  },
  {
    id: 'fake-refunds',
    title: { en: 'Fake Refunds', ta: 'போலி ரீபண்ட் மோசடி', hi: 'फर्जी रिफंड धोखाधड़ी' },
    description: {
      en: 'Attackers claim a failed payment or excess transfer is waiting and trick you into authorizing a debit.',
      ta: 'தோல்வியடைந்த பரிவர்த்தனையின் பணம் தயாராக உள்ளதாகக் கூறி உங்கள் கணக்கிலிருந்து பணத்தை எடுக்கிறார்கள்.',
      hi: 'लंबित रिफंड देने के बहाने आपसे नया डेबिट अप्रूव करवाया जाता है।',
    },
    howItWorks: {
      en: 'Legitimate refunds return automatically to the original payment method without extra links, QR codes, or PIN entries.',
      ta: 'உண்மையான ரீபண்ட் எந்த இணைப்போ பின்னோ இன்றி தானாகவே கணக்கிற்கு வந்து சேரும்.',
      hi: 'असली रिफंड बिना किसी लिंक, QR या पिन के अपने आप खाते में आ जाता है।',
    },
    warningSigns: {
      en: ['Refund requires clicking a form link or entering UPI PIN', 'Caller sends a collect request claiming it is a credit'],
      ta: ['ரீபண்ட் பெற படிவம் நிரப்ப அல்லது பின் உள்ளிட சொல்வது', 'கலெக்ட் கோரிக்கையை வரவு என்று கூறுவது'],
      hi: ['रिफंड के लिए फॉर्म भरने या पिन डालने को कहना', 'कलेक्ट रिक्वेस्ट को रिफंड बताना'],
    },
    example: 'Fictional: "Approve the Rs. 2,500 UPI collect request to receive your refund."',
    preventionTips: {
      en: ['Track refunds solely inside the merchant’s official app.', 'Never pay money to receive a refund.'],
      ta: ['வணிகரின் அதிகாரப்பூர்வ செயலியில் மட்டுமே ரீபண்ட் நிலையைப் பார்க்கவும்.', 'ரீபண்ட் பெற பணம் செலுத்த வேண்டாம்.'],
      hi: ['रिफंड की स्थिति केवल आधिकारिक ऐप में जांचें।', 'रिफंड पाने के लिए कभी भुगतान न करें।'],
    },
  },
  {
    id: 'job-scams',
    title: { en: 'Job Scams', ta: 'வேலை வாய்ப்பு மோசடி', hi: 'नौकरी के नाम पर धोखाधड़ी' },
    description: {
      en: 'Offers promising high daily income for liking videos or rating products often ask for escalating "registration" deposits.',
      ta: 'எளிமையான பணிகளுக்கு அதிக தினசரி வருமானம் எனக் கூறி பதிவு கட்டணம் வசூலித்து ஏமாற்றுகிறார்கள்.',
      hi: 'आसान काम के बदले अधिक दैनिक कमाई का लालच देकर पंजीकरण शुल्क मांगा जाता है।',
    },
    howItWorks: {
      en: 'Initial small payouts build trust before victims are asked to prepay larger amounts to unlock "VIP tasks".',
      ta: 'முதலில் சிறிய தொகையை வழங்கி நம்பிக்கையைப் பெற்று, பின்னர் பெரிய தொகையை பறிக்கிறார்கள்.',
      hi: 'शुरू में छोटी रकम देकर भरोसा जीता जाता है और फिर बड़े भुगतान की मांग होती है।',
    },
    warningSigns: {
      en: ['Guaranteed daily income with no interview', 'Registration or task-unlock deposit via UPI'],
      ta: ['நேர்காணல் இன்றி அதிக வருமான வாக்குறுதி', 'UPI மூலம் முன்பண பதிவு கட்டணம்'],
      hi: ['बिना इंटरव्यू के निश्चित दैनिक कमाई का वादा', 'यूपीआई से रजिस्ट्रेशन या टास्क फीस'],
    },
    example: 'Fictional: "Earn Rs. 3,000/day. Pay Rs. 499 onboarding fee via UPI."',
    preventionTips: {
      en: ['Legitimate employers never charge applicants registration fees.', 'Verify job offers on the company’s official career site.'],
      ta: ['உண்மையான நிறுவனங்கள் வேலைக்கு முன்பணம் கேட்காது.', 'நிறுவனத்தின் அதிகாரப்பூர்வ இணையதளத்தில் சரிபார்க்கவும்.'],
      hi: ['असली कंपनियां नौकरी के लिए कभी पैसे नहीं मांगतीं।', 'आधिकारिक करियर वेबसाइट पर सत्यापन करें।'],
    },
  },
  {
    id: 'investment-scams',
    title: { en: 'Investment Scams', ta: 'முதலீட்டு மோசடி', hi: 'निवेश धोखाधड़ी' },
    description: {
      en: 'Social media groups promise guaranteed doubled returns or secret trading tips and collect transfers into personal UPI accounts.',
      ta: 'சமூக ஊடகக் குழுக்கள் பணத்தை இரட்டிப்பாக்கி தருவதாகக் கூறி தனிப்பட்ட கணக்குகளில் பணம் வசூலிக்கின்றன.',
      hi: 'सोशल मीडिया समूह पैसे दोगुना करने का वादा करके व्यक्तिगत यूपीआई खातों में पैसे मंगवाते हैं।',
    },
    howItWorks: {
      en: 'Fake profit dashboards show rising balances, blocking withdrawals until victims pay extra "tax" or "clearance" fees.',
      ta: 'போலி லாபப் பலகையைக் காட்டி பணத்தை எடுக்க வரி செலுத்த வேண்டும் என ஏமாற்றுகிறார்கள்.',
      hi: 'नकली डैशबोर्ड पर लाभ दिखाकर निकासी के लिए अतिरिक्त टैक्स या फीस मांगी जाती है।',
    },
    warningSigns: {
      en: ['Guaranteed high returns with zero risk', 'Requests transfers to rotating personal UPI IDs'],
      ta: ['ஆபத்து இன்றி அதிக லாபம் என்ற வாக்குறுதி', 'தனிப்பட்ட UPI ஐடிகளுக்கு பணம் அனுப்பச் சொல்வது'],
      hi: ['बिना जोखिम के भारी निश्चित रिटर्न का दावा', 'व्यक्तिगत यूपीआई आईडी पर पैसे मांगना'],
    },
    example: 'Fictional: "Double your money in 7 days. Send Rs. 5,000 to our VIP group handle."',
    preventionTips: {
      en: ['Use only regulated financial platforms and brokers.', 'If a return sounds guaranteed and too high, treat it as a red flag.'],
      ta: ['ஒழுங்குபடுத்தப்பட்ட தளங்களில் மட்டுமே முதலீடு செய்யுங்கள்.', 'நம்ப முடியாத லாப வாக்குறுதிகளைத் தவிர்க்கவும்.'],
      hi: ['केवल पंजीकृत और विनियमित प्लेटफॉर्म्स का उपयोग करें।', 'असामान्य रूप से अधिक निश्चित रिटर्न के दावे से बचें।'],
    },
  },
  {
    id: 'impersonation',
    title: { en: 'Impersonation Scams', ta: 'ஆள்மாறாட்ட மோசடி', hi: 'पहचान बदलकर धोखाधड़ी' },
    description: {
      en: 'Fraudsters pose as a friend, relative, boss, or police officer facing an urgent emergency needing immediate UPI transfer.',
      ta: 'நண்பர், உறவினர் அல்லது அதிகாரி போல நடித்து அவசரமாக பணம் அனுப்பச் சொல்லி ஏமாற்றுகிறார்கள்.',
      hi: 'दोस्त, रिश्तेदार, बॉस या अधिकारी बनकर आपातकालीन स्थिति में तुरंत पैसे मांगे जाते हैं।',
    },
    howItWorks: {
      en: 'They claim a new phone number or urgent trouble to discourage you from calling the person’s real saved contact.',
      ta: 'புதிய எண் என்று கூறி பழைய எண்ணிற்கு அழைப்பதைத் தவிர்க்க வைக்கின்றனர்.',
      hi: 'नया नंबर बताकर वे आपको असली नंबर पर कॉल करने से रोकते हैं।',
    },
    warningSigns: {
      en: ['New WhatsApp number asking for urgent money', 'Avoids voice/video call verification'],
      ta: ['புதிய எண்ணில் இருந்து அவசர பண உதவி கோரிக்கை', 'குரல்/வீடியோ அழைப்பைத் தவிர்ப்பது'],
      hi: ['नए नंबर से अचानक पैसों की मांग', 'वॉइस या वीडियो कॉल से बचना'],
    },
    example: 'Fictional: "Hey, lost my phone. Send Rs. 8,000 urgently to this friend’s UPI."',
    preventionTips: {
      en: ['Call the person on their previously saved phone number before paying.', 'Check the real recipient bank name on the UPI confirmation screen.'],
      ta: ['பணம் அனுப்பும் முன் பழைய எண்ணிற்கு அழைத்து உறுதிப்படுத்தவும்.', 'UPI திரையில் உள்ள உண்மையான பெயரைப் பார்க்கவும்.'],
      hi: ['पैसे भेजने से पहले पुराने सेव किए गए नंबर पर कॉल करें।', 'यूपीआई स्क्रीन पर प्राप्तकर्ता का असली नाम जांचें।'],
    },
  },
  {
    id: 'collect-requests',
    title: { en: 'Collect Request Scams', ta: 'கலெக்ட் கோரிக்கை மோசடி', hi: 'कलेक्ट रिक्वेस्ट धोखाधड़ी' },
    description: {
      en: 'Instead of paying you, a scammer sends a "collect" (pull) request disguised as a credit or reward notification.',
      ta: 'பணம் அனுப்புவதற்கு பதிலாக பணத்தை எடுக்கும் கலெக்ட் கோரிக்கையை அனுப்பி ஏமாற்றுகிறார்கள்.',
      hi: 'पैसे भेजने के बजाय धोखेबाज आपके खाते से पैसे मांगने वाली कलेक्ट रिक्वेस्ट भेजते हैं।',
    },
    howItWorks: {
      en: 'Approving a collect request with your UPI PIN always debits money from your account.',
      ta: 'கலெக்ட் கோரிக்கையை UPI பின் கொண்டு அனுமதித்தால் பணம் உங்கள் கணக்கிலிருந்து செல்லும்.',
      hi: 'कलेक्ट रिक्वेस्ट को यूपीआई पिन से अप्रूव करने पर पैसा आपके खाते से कटता है।',
    },
    warningSigns: {
      en: ['Unexpected collect popup inside UPI app', 'Message says "Accept request to receive money"'],
      ta: ['எதிர்பாராத கலெக்ட் கோரிக்கை அறிவிப்பு', 'பணம் பெற கோரிக்கையை ஏற்கச் சொல்வது'],
      hi: ['यूपीआई ऐप में अनजान कलेक्ट रिक्वेस्ट पॉपअप', 'पैसे पाने के लिए रिक्वेस्ट अप्रूव करने को कहना'],
    },
    example: 'Fictional: "Click Pay to receive your Rs. 2,000 voucher in your bank."',
    preventionTips: {
      en: ['Read every UPI approval screen carefully: "You are paying" means money leaves.', 'Decline unknown collect requests immediately.'],
      ta: ['UPI அனுமதி திரையில் "நீங்கள் செலுத்துகிறீர்கள்" என்பதை கவனமாகப் படியுங்கள்.', 'தெரியாத கோரிக்கைகளை நிராகரிக்கவும்.'],
      hi: ['यूपीआई स्क्रीन पर ध्यान से पढ़ें कि पैसा जा रहा है या आ रहा है।', 'अज्ञात कलेक्ट रिक्वेस्ट को तुरंत अस्वीकार करें।'],
    },
  },
];

export interface LearningScenario {
  id: string;
  points: number;
  title: LocalizedText;
  situation: LocalizedText;
  question: LocalizedText;
  options: Record<LangCode, string[]>;
  correctIndex: number;
  explanation: LocalizedText;
  learningPoints: Record<LangCode, string[]>;
}

export const LEARNING_SCENARIOS: LearningScenario[] = [
  {
    id: 'sc-01',
    points: 100,
    title: { en: 'The Urgent KYC Text', ta: 'அவசர KYC குறுஞ்செய்தி', hi: 'तत्काल केवाईसी संदेश' },
    situation: {
      en: 'You receive an SMS: "Your bank account will be blocked in 20 minutes. Update KYC at http://kyc-fast.example and enter your OTP."',
      ta: 'ஒரு SMS வருகிறது: "20 நிமிடங்களில் உங்கள் வங்கி கணக்கு முடக்கப்படும். http://kyc-fast.example சென்று OTP உள்ளிடவும்."',
      hi: 'एक SMS आता है: "20 मिनट में आपका बैंक खाता बंद हो जाएगा। http://kyc-fast.example पर जाकर ओटीपी दर्ज करें।"',
    },
    question: {
      en: 'What is the safest next step?',
      ta: 'மிகப் பாதுகாப்பான அடுத்த நடவடிக்கை என்ன?',
      hi: 'सबसे सुरक्षित अगला कदम क्या है?',
    },
    options: {
      en: ['Click the link quickly so the account stays open', 'Reply to the SMS asking for proof', 'Ignore the link and verify inside your official banking app', 'Forward the OTP only after removing the last digit'],
      ta: ['கணக்கு முடங்காமல் இருக்க உடனே இணைப்பைத் திறக்கவும்', 'SMS-க்கு பதில் அனுப்பி சான்று கேட்கவும்', 'இணைப்பைத் தவிர்த்து அதிகாரப்பூர்வ வங்கி செயலியில் சரிபார்க்கவும்', 'கடைசி இலக்கத்தை நீக்கி OTP அனுப்பவும்'],
      hi: ['खाता बचाने के लिए जल्दी लिंक पर क्लिक करें', 'SMS का जवाब देकर सबूत मांगें', 'लिंक को अनदेखा कर आधिकारिक बैंक ऐप में जांचें', 'आखिरी अंक हटाकर ओटीपी भेज दें'],
    },
    correctIndex: 2,
    explanation: {
      en: 'Banks never threaten sudden 20-minute lockouts via unofficial SMS links or request OTPs to update KYC.',
      ta: 'வங்கிகள் அதிகாரப்பூர்வமற்ற இணைப்புகள் மூலம் 20 நிமிடங்களில் கணக்கு முடக்கம் என மிரட்டி OTP கேட்காது.',
      hi: 'बैंक कभी भी नकली लिंक या 20 मिनट की धमकी के साथ ओटीपी नहीं मांगते।',
    },
    learningPoints: {
      en: ['Artificial deadlines are designed to create panic.', 'Verify KYC status solely inside your official bank app.'],
      ta: ['செயற்கை காலக்கெடு பதற்றத்தை உருவாக்கவே பயன்படுத்தப்படுகிறது.', 'KYC நிலையை அதிகாரப்பூர்வ வங்கி செயலியில் மட்டும் சரிபார்க்கவும்.'],
      hi: ['कम समय की सीमा घबराहट पैदा करने के लिए दी जाती है।', 'केवाईसी की स्थिति केवल आधिकारिक बैंक ऐप में देखें।'],
    },
  },
  {
    id: 'sc-02',
    points: 100,
    title: { en: 'Selling a Study Desk Online', ta: 'ஆன்லைனில் மேசை விற்பனை', hi: 'ऑनलाइन मेज़ बेचना' },
    situation: {
      en: 'A buyer agrees to pay Rs. 4,000 for your desk and sends a QR code saying: "Scan this and enter your UPI PIN to receive the payment."',
      ta: 'ஒரு வாங்குபவர் ரூ.4,000 அனுப்ப ஒரு QR குறியீட்டை அனுப்பி "பணம் பெற ஸ்கேன் செய்து UPI பின் உள்ளிடவும்" என்கிறார்.',
      hi: 'एक खरीदार 4,000 रुपये देने के लिए QR कोड भेजता है और कहता है: "पैसे पाने के लिए इसे स्कैन कर यूपीआई पिन डालें।"',
    },
    question: {
      en: 'What happens if you follow their instruction?',
      ta: 'நீங்கள் அவர்களின் அறிவுறுத்தலைப் பின்பற்றினால் என்ன நடக்கும்?',
      hi: 'यदि आप उनकी बात मानते हैं तो क्या होगा?',
    },
    options: {
      en: ['Rs. 4,000 is credited to your bank', 'Rs. 4,000 is debited FROM your bank account', 'Your bank verifies the buyer automatically', 'Nothing happens until you call the bank'],
      ta: ['ரூ.4,000 உங்கள் கணக்கில் வரவு வைக்கப்படும்', 'ரூ.4,000 உங்கள் கணக்கிலிருந்து எடுக்கப்படும்', 'வங்கி வாங்குபவரைத் தானாக சரிபார்க்கும்', 'எதுவும் நடக்காது'],
      hi: ['4,000 रुपये आपके खाते में आएंगे', '4,000 रुपये आपके खाते से कट जाएंगे', 'बैंक खरीदार की जांच कर लेगा', 'कुछ नहीं होगा'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Scanning a payment QR code and entering your UPI PIN always sends money out of your account.',
      ta: 'QR ஸ்கேன் செய்து UPI பின் உள்ளிட்டால் எப்போதும் உங்கள் கணக்கிலிருந்து பணம் வெளியே தான் செல்லும்.',
      hi: 'QR कोड स्कैन कर यूपीआई पिन डालने से हमेशा पैसा आपके खाते से कटता है।',
    },
    learningPoints: {
      en: ['You never enter a UPI PIN to receive money.', 'Share only your UPI ID or your own receiving QR code.'],
      ta: ['பணம் பெற UPI பின் தேவையில்லை.', 'உங்கள் UPI ஐடி அல்லது உங்கள் QR குறியீட்டை மட்டும் பகிரவும்.'],
      hi: ['पैसे प्राप्त करने के लिए यूपीआई पिन नहीं डालना होता।', 'सिर्फ अपनी यूपीआई आईडी या अपना रिसीविंग QR साझा करें।'],
    },
  },
  {
    id: 'sc-03',
    points: 100,
    title: { en: 'Late-Night Power Cut Warning', ta: 'மின்சார துண்டிப்பு எச்சரிக்கை', hi: 'बिजली काटने की चेतावनी' },
    situation: {
      en: 'A text warns your electricity will be cut at 9:30 PM unless you call a mobile number listed in the message.',
      ta: 'ஒரு செய்தியில் இரவு 9:30 மணிக்கு மின்சாரம் துண்டிக்கப்படும் என்றும், உடனே ஒரு மொபைல் எண்ணிற்கு அழைக்கவும் என்றும் உள்ளது.',
      hi: 'एक संदेश कहता है कि रात 9:30 बजे बिजली कट जाएगी यदि आपने दिए गए मोबाइल नंबर पर कॉल नहीं किया।',
    },
    question: {
      en: 'How should you check your bill status?',
      ta: 'உங்கள் மின் கட்டண நிலையை எவ்வாறு சரிபார்க்க வேண்டும்?',
      hi: 'आपको अपना बिल स्टेटस कैसे जांचना चाहिए?',
    },
    options: {
      en: ['Call the mobile number right away', 'Install the screen-sharing app they recommend', 'Check your saved official utility app or consumer portal', 'Pay Rs. 10 to test if the officer is real'],
      ta: ['அந்த மொபைல் எண்ணிற்கு உடனே அழைக்கவும்', 'அவர்கள் சொல்லும் ஆப்பை நிறுவவும்', 'அதிகாரப்பூர்வ மின்வாரிய செயலி அல்லது இணையதளத்தில் சரிபார்க்கவும்', 'உண்மையா என பார்க்க ரூ.10 அனுப்பவும்'],
      hi: ['उस मोबाइल नंबर पर तुरंत कॉल करें', 'उनके बताए ऐप को इंस्टॉल करें', 'आधिकारिक बिजली ऐप या पोर्टल पर बिल जांचें', 'जांच के लिए 10 रुपये भेज दें'],
    },
    correctIndex: 2,
    explanation: {
      en: 'Official utility boards never issue sudden personal-mobile disconnection threats demanding remote apps or small test transfers.',
      ta: 'மின்வாரியம் தனிப்பட்ட மொபைல் எண்கள் மூலம் உடனடி துண்டிப்பு மிரட்டல் விடுக்காது.',
      hi: 'सरकारी बिजली बोर्ड व्यक्तिगत मोबाइल नंबर से अचानक कनेक्शन काटने की धमकी नहीं देते।',
    },
    learningPoints: {
      en: ['Always cross-check bill alerts inside an official biller app.', 'Never pay "test" amounts to unknown callers.'],
      ta: ['எப்போதும் அதிகாரப்பூர்வ செயலியில் கட்டணத்தைச் சரிபார்க்கவும்.', 'சோதனைக்காக கூட தெரியாதவர்களுக்கு பணம் அனுப்பாதீர்கள்.'],
      hi: ['बिल अलर्ट हमेशा आधिकारिक ऐप में जांचें।', 'अज्ञात कॉलर को टेस्ट राशि भी न भेजें।'],
    },
  },
  {
    id: 'sc-04',
    points: 100,
    title: { en: 'Refund Support Screen Share', ta: 'ரீபண்ட் உதவி ஸ்கிரீன் ஷேர்', hi: 'रिफंड सपोर्ट स्क्रीन शेयर' },
    situation: {
      en: 'A customer-care number found in an online ad asks you to install AnyDesk so they can "guide" your pending Rs. 1,200 refund.',
      ta: 'ஆன்லைன் விளம்பரத்தில் கண்ட உதவி எண், ரூ.1,200 ரீபண்டிற்காக AnyDesk நிறுவச் சொல்கிறது.',
      hi: 'एक ऑनलाइन विज्ञापन से मिले हेल्पलाइन नंबर ने 1,200 रुपये रिफंड के लिए AnyDesk इंस्टॉल करने को कहा।',
    },
    question: {
      en: 'Why is this dangerous?',
      ta: 'இது ஏன் ஆபத்தானது?',
      hi: 'यह खतरनाक क्यों है?',
    },
    options: {
      en: ['It uses too much mobile storage', 'It allows the caller to view your screen, OTPs, and banking apps', 'Refunds only work on desktop computers', 'AnyDesk slows down Wi-Fi speed'],
      ta: ['மொபைல் இடம் குறைந்துவிடும்', 'அழைப்பவர் உங்கள் திரை, OTP மற்றும் வங்கி செயலிகளை பார்க்க முடியும்', 'கணினியில் மட்டுமே ரீபண்ட் கிடைக்கும்', 'இணைய வேகம் குறையும்'],
      hi: ['इससे मोबाइल की स्टोरेज भरती है', 'कॉलर आपकी स्क्रीन, ओटीपी और बैंकिंग ऐप देख सकता है', 'रिफंड केवल कंप्यूटर पर मिलता है', 'इंटरनेट धीमा हो जाता है'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Remote-access apps let fraudsters watch OTP notifications live and capture credentials or initiate transfers.',
      ta: 'ரிமோட் ஆப் மூலம் மோசடியாளர்கள் உங்கள் OTP மற்றும் வங்கி விவரங்களை நேரடியாகப் பார்க்க முடியும்.',
      hi: 'रिमोट-एक्सेस ऐप से धोखेबाज आपके ओटीपी और बैंकिंग स्क्रीन लाइव देख सकते हैं।',
    },
    learningPoints: {
      en: ['Genuine customer support never asks for remote-access apps.', 'Get support numbers only inside the official app.'],
      ta: ['உண்மையான வாடிக்கையாளர் சேவை ரிமோட் ஆப்பை கேட்காது.', 'அதிகாரப்பூர்வ செயலியில் உள்ள எண்ணை மட்டுமே பயன்படுத்தவும்.'],
      hi: ['असली कस्टमर केयर कभी रिमोट ऐप नहीं मांगता।', 'सपोर्ट नंबर केवल आधिकारिक ऐप से ही लें।'],
    },
  },
  {
    id: 'sc-05',
    points: 100,
    title: { en: 'Cashback Reward Fee', ta: 'கேஷ்பேக் பரிசு கட்டணம்', hi: 'कैशबैक इनाम शुल्क' },
    situation: {
      en: 'A WhatsApp message says you won Rs. 5,000 cashback and asks for a Rs. 49 processing fee before midnight.',
      ta: 'ஒரு வாட்ஸ்அப் செய்தி ரூ.5,000 கேஷ்பேக் கிடைத்துள்ளதாகவும், நள்ளிரவுக்குள் ரூ.49 கட்டணம் செலுத்தவும் சொல்கிறது.',
      hi: 'व्हाट्सएप संदेश कहता है कि आपने 5,000 रुपये का कैशबैक जीता है और रात 12 बजे से पहले 49 रुपये फीस दें।',
    },
    question: {
      en: 'Why do scammers start with a small Rs. 49 fee?',
      ta: 'மோசடியாளர்கள் ஏன் ரூ.49 என்ற சிறிய கட்டணத்திலிருந்து தொடங்குகிறார்கள்?',
      hi: 'धोखेबाज 49 रुपये की छोटी फीस से क्यों शुरू करते हैं?',
    },
    options: {
      en: ['Small fees feel low-risk and trick you into paying or entering a phishing link', 'Banks legally require Rs. 49 for all rewards', 'It helps verify your email address', 'Because cashback cannot exceed Rs. 4,951'],
      ta: ['சிறிய தொகை பாதுகாப்பாக தோன்றி போலி இணைப்பிலோ பணத்திலோ சிக்க வைக்கிறது', 'சட்டப்படி ரூ.49 கட்டணம் அவசியம்', 'மின்னஞ்சலை சரிபார்க்க உதவும்', 'கேஷ்பேக் வரம்பு உள்ளது'],
      hi: ['छोटी रकम सुरक्षित लगती है और लोग फर्जी लिंक या भुगतान में फंस जाते हैं', 'बैंक कानूनन 49 रुपये मांगते हैं', 'ईमेल जांचने के लिए', 'कैशबैक सीमा के कारण'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Small fees lower skepticism and often lead to larger follow-up demands or stolen card/UPI credentials.',
      ta: 'சிறிய கட்டணம் சந்தேகத்தை குறைத்து பின்னர் பெரிய இழப்புக்கு வழிவகுக்கும்.',
      hi: 'छोटी फीस शक कम करती है और आगे बड़ी ठगी या कार्ड/यूपीआई चोरी का रास्ता खोलती है।',
    },
    learningPoints: {
      en: ['Genuine cashback never charges an upfront fee.', 'Check rewards exclusively inside your official payment app.'],
      ta: ['உண்மையான கேஷ்பேக்கிற்கு முன்பணம் தேவையில்லை.', 'அதிகாரப்பூர்வ செயலியின் Rewards பகுதியில் மட்டும் பார்க்கவும்.'],
      hi: ['असली कैशबैक के लिए कभी अग्रिम शुल्क नहीं लगता।', 'इनाम केवल अपने आधिकारिक पेमेंट ऐप में देखें।'],
    },
  },
  {
    id: 'sc-06',
    points: 100,
    title: { en: 'Friend Using a New Number', ta: 'புதிய எண்ணில் நண்பர் செய்தி', hi: 'नए नंबर से दोस्त का संदेश' },
    situation: {
      en: 'An unknown WhatsApp number displaying your friend’s photo asks for an urgent Rs. 6,000 hospital transfer to a stranger’s UPI ID.',
      ta: 'உங்கள் நண்பரின் புகைப்படம் கொண்ட தெரியாத எண், அவசர மருத்துவ செலவிற்காக ரூ.6,000 அனுப்பச் சொல்கிறது.',
      hi: 'आपके दोस्त की फोटो लगे अनजान व्हाट्सएप नंबर से अस्पताल के लिए तुरंत 6,000 रुपये मांगे गए।',
    },
    question: {
      en: 'What is the smartest action first?',
      ta: 'முதலில் செய்ய வேண்டிய புத்திசாலித்தனமான செயல் என்ன?',
      hi: 'सबसे पहले क्या करना चाहिए?',
    },
    options: {
      en: ['Send half the money immediately', 'Call your friend on their previously saved phone number', 'Trust it because the profile picture matches', 'Pay the UPI ID and ask later'],
      ta: ['உடனே பாதி தொகையை அனுப்பவும்', 'உங்களிடம் சேமித்த பழைய எண்ணிற்கு அழைத்து உறுதிப்படுத்தவும்', 'புகைப்படம் இருப்பதால் நம்பவும்', 'பணம் அனுப்பி பிறகு கேட்கவும்'],
      hi: ['तुरंत आधे पैसे भेज दें', 'दोस्त के पहले से सेव किए नंबर पर कॉल करें', 'फोटो देखकर भरोसा कर लें', 'पैसे भेजकर बाद में पूछें'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Profile photos are easy to copy. Calling the person’s real saved number immediately exposes impersonation.',
      ta: 'சுயவிவரப் படத்தை எளிதாக நகலெடுக்கலாம். பழைய எண்ணிற்கு அழைத்து உறுதிப்படுத்துவதே சிறந்தது.',
      hi: 'प्रोफाइल फोटो कॉपी करना आसान है। पुराने नंबर पर कॉल करने से सच तुरंत सामने आ जाता है।',
    },
    learningPoints: {
      en: ['Never trust a new number solely from its display picture.', 'Always verify urgent family/friend requests by direct call.'],
      ta: ['சுயவிவரப் படத்தை மட்டும் பார்த்து புதிய எண்ணை நம்பாதீர்கள்.', 'நேரடி அழைப்பின் மூலம் உறுதிப்படுத்தவும்.'],
      hi: ['सिर्फ फोटो देखकर नए नंबर पर भरोसा न करें।', 'सीधे कॉल करके हमेशा पुष्टि करें।'],
    },
  },
  {
    id: 'sc-07',
    points: 100,
    title: { en: 'Product-Rating Daily Job', ta: 'மதிப்பாய்வு வேலை வாய்ப்பு', hi: 'प्रोडक्ट रेटिंग जॉब ऑफर' },
    situation: {
      en: 'A Telegram message promises Rs. 3,000/day for rating hotels, but requires a Rs. 500 refundable deposit to start "Level 1".',
      ta: 'ஹோட்டல்களை மதிப்பிடுவதற்கு தினமும் ரூ.3,000 தருவதாகக் கூறி ரூ.500 முன்பணம் கேட்கப்படுகிறது.',
      hi: 'होटल रेटिंग के लिए रोज 3,000 रुपये देने का वादा कर 500 रुपये डिपॉजिट मांगा गया।',
    },
    question: {
      en: 'Which pattern does this match?',
      ta: 'இது எந்த மோசடி வகையுடன் பொருந்துகிறது?',
      hi: 'यह किस धोखाधड़ी पैटर्न से मेल खाता है?',
    },
    options: {
      en: ['Verified corporate recruitment', 'Prepaid task/job scam', 'Routine cashback offer', 'Bank KYC notice'],
      ta: ['அங்கீகரிக்கப்பட்ட நிறுவன வேலைவாய்ப்பு', 'முன்பண வேலை மோசடி', 'வழக்கமான கேஷ்பேக்', 'வங்கி KYC அறிவிப்பு'],
      hi: ['सत्यापित नौकरी भर्ती', 'प्रीपेड टास्क/जॉब स्कैम', 'सामान्य कैशबैक', 'बैंक केवाईसी सूचना'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Task scams hook victims with unrealistic daily pay and demand escalating upfront deposits.',
      ta: 'அதிக வருமானம் காட்டி முன்பணம் வசூலிப்பது வேலை மோசடியின் பொதுவான முறை.',
      hi: 'असामान्य कमाई का लालच देकर अग्रिम शुल्क मांगना जॉब स्कैम का मुख्य लक्षण है।',
    },
    learningPoints: {
      en: ['Real employers do not ask candidates for deposits.', 'Report and leave unsolicited earnings groups.'],
      ta: ['உண்மையான நிறுவனங்கள் வேலைக்கு முன்பணம் கேட்காது.', 'தெரியாத வருமானக் குழுக்களில் இருந்து வெளியேறவும்.'],
      hi: ['असली कंपनियां कभी डिपॉजिट नहीं मांगतीं।', 'ऐसे अनजान समूहों से तुरंत बाहर निकलें।'],
    },
  },
  {
    id: 'sc-08',
    points: 100,
    title: { en: 'Unexpected Collect Request', ta: 'எதிர்பாராத கலெக்ட் கோரிக்கை', hi: 'अप्रत्याशित कलेक्ट रिक्वेस्ट' },
    situation: {
      en: 'Your UPI app shows a Rs. 2,200 collect request from "VoucherRefundDept" right after a stranger promises you a festival bonus.',
      ta: 'பண்டிகை போனஸ் தருவதாக ஒரு நபர் கூறியவுடன் "VoucherRefundDept" என்ற பெயரில் ரூ.2,200 கலெக்ட் கோரிக்கை வருகிறது.',
      hi: 'फेस्टिव बोनस का वादा मिलने के तुरंत बाद "VoucherRefundDept" से 2,200 रुपये की कलेक्ट रिक्वेस्ट आती है।',
    },
    question: {
      en: 'What should you tap?',
      ta: 'நீங்கள் எதை அழுத்த வேண்டும்?',
      hi: 'आपको क्या चुनना चाहिए?',
    },
    options: {
      en: ['Approve and enter UPI PIN', 'Decline the collect request', 'Approve to check if money comes in', 'Share screenshot of your PIN'],
      ta: ['அனுமதித்து UPI பின் உள்ளிடவும்', 'கலெக்ட் கோரிக்கையை நிராகரிக்கவும்', 'சரிபார்க்க அனுமதிக்கவும்', 'பின் திரையைப் பகிரவும்'],
      hi: ['अप्रूव कर यूपीआई पिन डालें', 'कलेक्ट रिक्वेस्ट को अस्वीकार (Decline) करें', 'जांचने के लिए अप्रूव करें', 'पिन का स्क्रीनशॉट भेजें'],
    },
    correctIndex: 1,
    explanation: {
      en: 'A collect request always pulls money OUT of your account once approved.',
      ta: 'கலெக்ட் கோரிக்கையை அனுமதித்தால் பணம் உங்கள் கணக்கிலிருந்து வெளியே செல்லும்.',
      hi: 'कलेक्ट रिक्वेस्ट अप्रूव करने पर पैसा हमेशा आपके खाते से निकलता है।',
    },
    learningPoints: {
      en: ['Always decline unknown collect requests.', 'Read the exact debit wording on your UPI screen.'],
      ta: ['தெரியாத கலெக்ட் கோரிக்கைகளை நிராகரிக்கவும்.', 'UPI திரையில் உள்ள வரிகளையும் கவனமாகப் படிக்கவும்.'],
      hi: ['अज्ञात कलेक्ट रिक्वेस्ट तुरंत अस्वीकार करें।', 'यूपीआई स्क्रीन पर लिखे शब्दों को ध्यान से पढ़ें।'],
    },
  },
  {
    id: 'sc-09',
    points: 100,
    title: { en: 'Spotting a Legitimate Bank Alert', ta: 'உண்மையான வங்கி அறிவிப்பைக் கண்டறிதல்', hi: 'असली बैंक अलर्ट पहचानना' },
    situation: {
      en: 'You just paid Rs. 450 at a grocery store. An SMS arrives showing Rs. 450 debited, your masked account XX4821, available balance, and "Never share OTP or PIN." It contains no links.',
      ta: 'நீங்கள் கடையில் ரூ.450 செலுத்தினீர்கள். அந்தத் தொகை, கணக்கு XX4821, இருப்புத் தொகை மற்றும் "OTP/PIN பகிர வேண்டாம்" என்ற எச்சரிக்கை மட்டுமே உள்ள SMS வருகிறது.',
      hi: 'आपने दुकान पर 450 रुपये दिए। SMS में 450 डेबिट, खाता XX4821, बैलेंस और "ओटीपी/पिन साझा न करें" लिखा है। कोई लिंक नहीं है।',
    },
    question: {
      en: 'How should you classify this notification?',
      ta: 'இந்த அறிவிப்பை எவ்வாறு வகைப்படுத்துவீர்கள்?',
      hi: 'आप इस सूचना को कैसे वर्गीकृत करेंगे?',
    },
    options: {
      en: ['Guaranteed fraud because it mentions OTP', 'Low risk routine confirmation matching your real purchase', 'High risk phishing attempt', 'Send Rs. 1 to confirm the merchant'],
      ta: ['OTP என்ற சொல் உள்ளதால் நிச்சயம் மோசடி', 'உங்கள் வாங்குதலுடன் பொருந்தும் குறைந்த ஆபத்து அறிவிப்பு', 'அதிக ஆபத்து ஃபிஷிங்', 'உறுதிப்படுத்த ரூ.1 அனுப்பவும்'],
      hi: ['ओटीपी शब्द होने के कारण पक्का फ्रॉड', 'आपकी असली खरीद से मेल खाने वाली कम जोखिम वाली सूचना', 'हाई रिस्क फिशिंग', 'जांच के लिए 1 रुपये भेजें'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Context matters: mentioning "never share OTP" in a matching debit alert without links or requests is protective, not fraudulent.',
      ta: 'இணைப்புகளோ கோரிக்கைகளோ இன்றி "OTP பகிர வேண்டாம்" என்பது பாதுகாப்பு அறிவுரை மட்டுமே; மோசடி அல்ல.',
      hi: 'संदर्भ जरूरी है: बिना लिंक या मांग के "ओटीपी साझा न करें" लिखना सुरक्षा चेतावनी है, धोखाधड़ी नहीं।',
    },
    learningPoints: {
      en: ['Do not judge a message by isolated keywords alone.', 'Match debit alerts against your own actual spending.'],
      ta: ['தனித்த வார்த்தைகளை மட்டும் வைத்து முடிவு செய்யாதீர்கள்.', 'உங்கள் செலவுடன் அறிவிப்பை ஒப்பிட்டுப் பாருங்கள்.'],
      hi: ['सिर्फ एक शब्द देखकर संदेश को जज न करें।', 'डेबिट अलर्ट को अपनी वास्तविक खरीद से मिलाएं।'],
    },
  },
  {
    id: 'sc-10',
    points: 100,
    title: { en: 'Doubling Money in 7 Days', ta: '7 நாட்களில் பணம் இரட்டிப்பு', hi: '7 दिन में पैसा दोगुना' },
    situation: {
      en: 'A social-media channel guarantees 2x returns in 7 days and posts a personal UPI ID for deposits, warning slots close in 10 minutes.',
      ta: '7 நாட்களில் பணம் இரட்டிப்பாகும் என்று உத்தரவாதம் அளிக்கும் குழு, 10 நிமிடங்களில் இடம் முடியும் என தனிப்பட்ட UPI ஐடியை அனுப்புகிறது.',
      hi: 'एक सोशल मीडिया चैनल 7 दिन में दोगुने रिटर्न की गारंटी देता है और 10 मिनट की समय-सीमा बताकर व्यक्तिगत यूपीआई आईडी देता है।',
    },
    question: {
      en: 'Which manipulation tactics appear here?',
      ta: 'இதில் எந்த உளவியல் உத்திகள் பயன்படுத்தப்பட்டுள்ளன?',
      hi: 'इसमें कौन-सी भावनात्मक रणनीतियां इस्तेमाल की गई हैं?',
    },
    options: {
      en: ['Reward lure and artificial urgency', 'Standard bank security warning', 'Legitimate tax notice', 'Helpful customer verification'],
      ta: ['பரிசு ஆசையும் செயற்கை அவசரமும்', 'சாதாரண வங்கி பாதுகாப்பு எச்சரிக்கை', 'வரித்துறை அறிவிப்பு', 'வாடிக்கையாளர் சரிபார்ப்பு'],
      hi: ['लालच (Reward) और नकली जल्दबाजी (Urgency)', 'सामान्य बैंक सुरक्षा सूचना', 'आयकर नोटिस', 'ग्राहक सत्यापन'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Unrealistic return promises paired with countdown urgency push victims to transfer funds before researching.',
      ta: 'அதிக லாப வாக்குறுதியும் அவசர காலக்கெடுவும் சிந்திப்பதைத் தடுத்து பணம் அனுப்பத் தூண்டுகின்றன.',
      hi: 'अवास्तविक रिटर्न और 10 मिनट की जल्दबाजी लोगों को जांच किए बिना पैसे भेजने पर मजबूर करती है।',
    },
    learningPoints: {
      en: ['No legitimate investment guarantees doubled returns in a week.', 'Pause and check regulatory registration first.'],
      ta: ['எந்த உண்மையான முதலீடும் ஒரு வாரத்தில் இரட்டிப்பு உத்தரவாதம் அளிக்காது.', 'முதலில் அதிகாரப்பூர்வ பதிவை சரிபார்க்கவும்.'],
      hi: ['कोई भी वैध निवेश एक हफ्ते में दोगुने रिटर्न की गारंटी नहीं देता।', 'पहले नियामक पंजीकरण की जांच करें।'],
    },
  },
];

export const DAILY_TIPS: Record<LangCode, string[]> = {
  en: [
    'Your UPI PIN is strictly for sending money out—never enter it to accept a refund, cashback, or prize.',
    'Pause for 30 seconds whenever a message threatens an account lockout or demands action within minutes.',
    'Before calling a helpline found online, cross-check the number inside your official banking app.',
    'Treat every QR code sent by an unknown buyer or caller as a debit request, never a payment receipt.',
  ],
  ta: [
    'UPI பின் எண் பணம் அனுப்புவதற்கு மட்டுமே—ரீபண்ட் அல்லது பரிசு பெற ஒருபோதும் அதை உள்ளிட வேண்டாம்.',
    'கணக்கு முடக்கம் அல்லது உடனடி நடவடிக்கை என மிரட்டும் செய்திகளைப் பார்த்தால் 30 விநாடிகள் நிறுத்தி சிந்தியுங்கள்.',
    'இணையத்தில் காணும் உதவி எண்ணிற்கு அழைக்கும் முன் அதிகாரப்பூர்வ வங்கி செயலியில் சரிபார்க்கவும்.',
    'தெரியாதவர் அனுப்பும் QR குறியீடு பணம் பெறுவதற்கானது அல்ல; பணம் எடுப்பதற்கானது என்பதை நினைவில் கொள்ளுங்கள்.',
  ],
  hi: [
    'आपका यूपीआई पिन केवल पैसे भेजने के लिए है—रिफंड, कैशबैक या इनाम पाने के लिए इसे कभी दर्ज न करें।',
    'जब भी कोई संदेश खाता बंद करने की धमकी दे या कुछ मिनटों में कार्रवाई मांगे, तो 30 सेकंड रुकें।',
    'ऑनलाइन मिले हेल्पलाइन नंबर पर कॉल करने से पहले अपने आधिकारिक बैंक ऐप में नंबर जांचें।',
    'अज्ञात व्यक्ति द्वारा भेजा गया हर QR कोड पैसे काटने का अनुरोध है, प्राप्त करने का नहीं।',
  ],
};
