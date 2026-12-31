import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Loader2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { AnalysisResult, LangCode } from '../types';

interface SamplePrompt {
  id: string;
  label: Record<LangCode, string>;
  tag: Record<LangCode, string>;
  language: LangCode;
  text: string;
}

const CURATED_PROMPTS: SamplePrompt[] = [
  {
    id: 'kyc',
    label: {
      en: 'Fake KYC Lockout SMS',
      ta: 'போலி KYC முடக்க SMS',
      hi: 'फर्जी KYC लॉकआउट SMS',
    },
    tag: {
      en: 'Urgency · Credential theft',
      ta: 'அவசரம் · OTP திருட்டு',
      hi: 'जल्दबाज़ी · OTP चोरी',
    },
    language: 'en',
    text: 'URGENT: Your bank account will be blocked in 15 minutes because your KYC is expired. Click http://kyc-update-alert.example/verify and share your OTP immediately to reactivate.',
  },
  {
    id: 'digital-arrest',
    label: {
      en: 'Digital Arrest Call',
      ta: 'டிஜிட்டல் கைது மிரட்டல்',
      hi: 'डिजिटल अरेस्ट धमकी',
    },
    tag: {
      en: 'Authority · Fear tactic',
      ta: 'அதிகார · பயம் தந்திரம்',
      hi: 'अधिकार · डर का दबाव',
    },
    language: 'en',
    text: 'URGENT NOTICE: Cyber Crime cell has linked your Aadhaar to a money-laundering parcel. Stay on this video call and transfer Rs. 15,000 refundable verification deposit immediately or an arrest warrant will be issued.',
  },
  {
    id: 'qr-refund',
    label: {
      en: 'QR Refund Trap (HI)',
      ta: 'QR ரீபண்ட் மோசடி (HI)',
      hi: 'QR रिफंड धोखाधड़ी',
    },
    tag: {
      en: 'Hindi · PIN deception',
      ta: 'இந்தி · PIN ஏமாற்று',
      hi: 'हिंदी · पिन धोखा',
    },
    language: 'hi',
    text: 'नमस्ते, आपका 3,500 रुपये का रिफंड लंबित है। तुरंत पैसा प्राप्त करने के लिए यह क्यूआर (QR) कोड स्कैन करें और अपना यूपीआई पिन दर्ज करें।',
  },
  {
    id: 'safe-refund',
    label: {
      en: 'Legitimate Refund Notice',
      ta: 'உண்மையான ரீபண்ட் தகவல்',
      hi: 'वैध रिफंड सूचना',
    },
    tag: {
      en: 'Safe control sample',
      ta: 'பாதுகாப்பான மாதிரி',
      hi: 'सुरक्षित उदाहरण',
    },
    language: 'en',
    text: 'Your refund of Rs. 699.00 for Order #ORD-88412 has been initiated to your original UPI account and will reflect in 3-5 business days. No action, link, or UPI PIN is required.',
  },
];

const COPY: Record<
  LangCode,
  {
    title: string;
    subtitle: string;
    fictionalNote: string;
    sampleLabel: string;
    analyzing: string;
    errorFallback: string;
    riskHigh: string;
    riskMedium: string;
    riskLow: string;
    topSignals: string;
    noSignals: string;
    openFull: string;
    highlightsCount: string;
    runAgain: string;
  }
> = {
  en: {
    title: 'Try a Live Analysis Right Here',
    subtitle:
      'Select any fictional sample message below to see our real risk engine score it, flag suspicious phrases, and explain every warning sign in seconds.',
    fictionalNote: 'Fictional demonstration prompts · Runs on the live backend analyzer',
    sampleLabel: 'Sample message',
    analyzing: 'Analyzing sample message...',
    errorFallback: 'Could not reach the analysis service. Open the full analyzer to try again.',
    riskHigh: 'HIGH RISK',
    riskMedium: 'MEDIUM RISK',
    riskLow: 'LOW RISK',
    topSignals: 'Top detected factors',
    noSignals: 'No major fraud signals detected in this message.',
    openFull: 'Open Full Breakdown & Highlighter',
    highlightsCount: 'suspicious phrases highlighted',
    runAgain: 'Retry scan',
  },
  ta: {
    title: 'நேரலை ஆய்வை இங்கேயே முயற்சிக்கவும்',
    subtitle:
      'கீழுள்ள கற்பனை மாதிரிச் செய்திகளில் ஒன்றைத் தேர்ந்தெடுத்து, அபாய மதிப்பெண், சந்தேகத் தொடர்கள் மற்றும் விளக்கங்களை உடனே காணுங்கள்.',
    fictionalNote: 'கற்பனை பயிற்சிச் செய்திகள் · நேரடி ஆய்வு இயந்திரத்தில் இயங்குகிறது',
    sampleLabel: 'மாதிரிச் செய்தி',
    analyzing: 'மாதிரிச் செய்தி ஆய்வு செய்யப்படுகிறது...',
    errorFallback: 'ஆய்வு சேவையை அணுக முடியவில்லை. முழு ஆய்வகத்தில் மீண்டும் முயற்சிக்கவும்.',
    riskHigh: 'அதிக அபாயம்',
    riskMedium: 'நடுத்தர அபாயம்',
    riskLow: 'குறைந்த அபாயம்',
    topSignals: 'கண்டறியப்பட்ட முக்கிய காரணிகள்',
    noSignals: 'பெரிய மோசடி அறிகுறிகள் கண்டறியப்படவில்லை.',
    openFull: 'முழு விளக்கம் மற்றும் குறிப்புகளைத் திற',
    highlightsCount: 'சந்தேகத் தொடர்கள் குறிக்கப்பட்டுள்ளன',
    runAgain: 'மீண்டும் ஆய்வு செய்',
  },
  hi: {
    title: 'यहीं लाइव विश्लेषण आज़माएँ',
    subtitle:
      'नीचे दिए गए किसी भी काल्पनिक संदेश को चुनें और वास्तविक रिस्क स्कोर, संदिग्ध वाक्यांश और उनके कारण तुरंत देखें।',
    fictionalNote: 'काल्पनिक डेमो संदेश · लाइव विश्लेषण इंजन पर आधारित',
    sampleLabel: 'नमूना संदेश',
    analyzing: 'संदेश का विश्लेषण हो रहा है...',
    errorFallback: 'विश्लेषण सेवा उपलब्ध नहीं है। पूर्ण एनालाइज़र खोलकर पुनः प्रयास करें।',
    riskHigh: 'उच्च जोखिम',
    riskMedium: 'मध्यम जोखिम',
    riskLow: 'कम जोखिम',
    topSignals: 'प्रमुख पहचाने गए संकेत',
    noSignals: 'इस संदेश में कोई बड़ा धोखाधड़ी संकेत नहीं मिला।',
    openFull: 'पूरा विश्लेषण और हाइलाइटर खोलें',
    highlightsCount: 'संदिग्ध वाक्यांश चिन्हित',
    runAgain: 'पुनः जाँच करें',
  },
};

export function LandingLiveDemo() {
  const { lang } = useApp();
  const c = COPY[lang];

  const [selectedId, setSelectedId] = useState<string>(CURATED_PROMPTS[0].id);
  const [cache, setCache] = useState<Record<string, AnalysisResult>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const activePrompt =
    CURATED_PROMPTS.find((p) => p.id === selectedId) || CURATED_PROMPTS[0];
  const cacheKey = `${lang}:${activePrompt.id}`;
  const result = cache[cacheKey] || null;

  const runAnalysis = async (prompt: SamplePrompt, targetLang: LangCode) => {
    const key = `${targetLang}:${prompt.id}`;
    setError('');
    setLoading(true);
    try {
      const res = await api.analyzeMessage({
        text: prompt.text,
        inputLanguage: prompt.language,
        explanationLanguage: targetLang,
        scanType: 'message',
        saveToHistory: false,
      });
      setCache((prev) => ({ ...prev, [key]: res.result }));
    } catch {
      setError(c.errorFallback);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!cache[cacheKey]) {
      void runAnalysis(activePrompt, lang);
    } else {
      setError('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  const clampedScore = result ? Math.max(0, Math.min(100, result.risk_score)) : 0;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedScore / 100) * circumference;

  const riskMeta = result
    ? {
        HIGH: {
          label: c.riskHigh,
          color: '#EF4444',
          textClass: 'text-[#F87171]',
          glow: 'shadow-[0_0_28px_rgba(239,68,68,0.18)]',
          Icon: ShieldAlert,
        },
        MEDIUM: {
          label: c.riskMedium,
          color: '#F59E0B',
          textClass: 'text-[#FBBF24]',
          glow: 'shadow-[0_0_28px_rgba(245,158,11,0.16)]',
          Icon: AlertTriangle,
        },
        LOW: {
          label: c.riskLow,
          color: '#16A34A',
          textClass: 'text-[#4ADE80]',
          glow: 'shadow-[0_0_28px_rgba(22,163,74,0.18)]',
          Icon: ShieldCheck,
        },
      }[result.risk_level]
    : null;

  const topFactors =
    result?.risk_breakdown?.factors
      .filter((f) => f.status === 'detected')
      .sort((a, b) => b.contribution_points - a.contribution_points)
      .slice(0, 3) || [];

  return (
    <section
      id="live-demo"
      className="bg-[#101820] border-b border-[#30434A] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-emerald-ambient opacity-70"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {c.title}
            </h2>
            <p className="mt-3 text-base text-[#B8C7CC] leading-relaxed">
              {c.subtitle}
            </p>
          </div>
          <p className="text-xs text-[#A7F3D0] shrink-0">{c.fictionalNote}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Prompt Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {CURATED_PROMPTS.map((prompt) => {
              const active = prompt.id === selectedId;
              return (
                <button
                  key={prompt.id}
                  type="button"
                  onClick={() => setSelectedId(prompt.id)}
                  aria-pressed={active}
                  className={`w-full text-left rounded-xl border p-4 transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#1C2B32] border-[#00C897] shadow-[0_8px_28px_rgba(0,168,120,0.14)] -translate-y-0.5'
                      : 'bg-[#17232B] border-[#30434A] hover:border-[#00A878]/50 hover:bg-[#1C2B32]/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-white">
                      {prompt.label[lang]}
                    </span>
                    <span className="font-mono text-[11px] text-[#A7F3D0] shrink-0">
                      {prompt.language.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-[#B8C7CC] mt-1">{prompt.tag[lang]}</p>
                  <p className="text-xs text-[#8FA2A9] mt-2 line-clamp-2 leading-relaxed">
                    “{prompt.text}”
                  </p>
                </button>
              );
            })}
          </div>

          {/* Live Analysis Output Preview */}
          <div className="lg:col-span-7 bg-[#1C2B32] border border-[#30434A] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_14px_40px_rgba(0,0,0,0.34)]">
            <div className="space-y-5">
              {/* Sample message preview */}
              <div className="rounded-xl bg-[#101820]/80 border border-[#30434A] p-4">
                <p className="text-xs font-medium text-[#A7F3D0] mb-1.5">
                  {c.sampleLabel} · {activePrompt.language.toUpperCase()}
                </p>
                <p className="text-sm text-white/95 leading-relaxed">{activePrompt.text}</p>
              </div>

              {/* Result / Loading / Error */}
              {loading && !result ? (
                <div className="py-12 flex flex-col items-center justify-center gap-3 text-sm text-[#B8C7CC]">
                  <Loader2 className="w-6 h-6 text-[#00C897] animate-spin" />
                  <span>{c.analyzing}</span>
                </div>
              ) : error && !result ? (
                <div className="py-8 text-center space-y-3">
                  <p className="text-sm text-[#FCA5A5]">{error}</p>
                  <button
                    type="button"
                    onClick={() => void runAnalysis(activePrompt, lang)}
                    className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-white hover:border-[#00C897] cursor-pointer"
                  >
                    {c.runAgain}
                  </button>
                </div>
              ) : result && riskMeta ? (
                <div className="space-y-5 animate-fade-up">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-5 border-b border-[#30434A]">
                    <div
                      className={`relative w-24 h-24 shrink-0 rounded-full ${riskMeta.glow}`}
                    >
                      <svg
                        viewBox="0 0 92 92"
                        className="w-full h-full -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="46"
                          cy="46"
                          r={radius}
                          fill="#101820"
                          stroke="#30434A"
                          strokeWidth="7"
                        />
                        <circle
                          cx="46"
                          cy="46"
                          r={radius}
                          fill="none"
                          stroke={riskMeta.color}
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={offset}
                          className="transition-[stroke-dashoffset] duration-300"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-mono text-xl font-bold text-white tabular-nums leading-none">
                          {clampedScore}
                        </span>
                        <span className="text-[10px] text-[#B8C7CC] mt-0.5 tabular-nums">
                          / 100
                        </span>
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`inline-flex items-center gap-2 font-display text-lg font-bold ${riskMeta.textClass}`}
                      >
                        <riskMeta.Icon className="w-5 h-5 shrink-0" />
                        <span>{riskMeta.label}</span>
                      </div>
                      <p className="text-sm text-[#B8C7CC] mt-1.5 leading-relaxed">
                        {result.summary}
                      </p>
                      {(result.highlighted_phrases?.length ?? 0) > 0 && (
                        <p className="text-xs text-[#A7F3D0] mt-2 font-mono tabular-nums">
                          {result.highlighted_phrases!.length} {c.highlightsCount}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-white mb-2.5">
                      {c.topSignals}
                    </p>
                    {topFactors.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {topFactors.map((f) => (
                          <div
                            key={f.key}
                            className="rounded-lg bg-[#17232B] border border-[#30434A] p-3"
                          >
                            <p className="text-xs font-semibold text-white leading-snug">
                              {f.label}
                            </p>
                            <p className="font-mono text-xs text-[#FBBF24] mt-1 tabular-nums">
                              +{f.contribution_points} pts
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#B8C7CC]">{c.noSignals}</p>
                    )}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="pt-5 mt-5 border-t border-[#30434A] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#8FA2A9]">
                {result?.engine_mode === 'gemini_ai'
                  ? 'Gemini AI + Deterministic Rules'
                  : 'Deterministic Safety Engine'}
              </span>
              <Link
                to="/analyzer"
                state={{ presetText: activePrompt.text, presetLang: activePrompt.language }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors whitespace-nowrap"
              >
                <span>{c.openFull}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
