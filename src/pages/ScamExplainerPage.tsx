import { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { ScamPatternItem } from '../types';

const QUIZ_QUESTIONS = [
  {
    prompt: {
      en: '"Scan this QR code and enter your UPI PIN to receive your Rs. 2,500 marketplace refund."',
      ta: '"ரூ.2,500 ரீபண்ட் பெற இந்த QR குறியீட்டை ஸ்கேன் செய்து UPI பின் உள்ளிடவும்."',
      hi: '"2,500 रुपये रिफंड पाने के लिए यह QR कोड स्कैन कर अपना यूपीआई पिन डालें।"',
    },
    options: ['QR-Code & Refund Scam', 'Legitimate Bank Refund', 'Standard Bill Reminder'],
    correct: 0,
  },
  {
    prompt: {
      en: '"Final warning: Power cut at 9:30 PM. Install QuickSupport app and call this mobile number."',
      ta: '"இறுதி எச்சரிக்கை: இரவு 9:30 மணிக்கு மின்சாரம் துண்டிக்கப்படும். QuickSupport ஆப் நிறுவவும்."',
      hi: '"अंतिम चेतावनी: रात 9:30 बजे बिजली कट जाएगी। QuickSupport ऐप इंस्टॉल कर कॉल करें।"',
    },
    options: ['Safe Utility Reminder', 'Fake Customer-Care & Remote Access Scam', 'Cashback Reward'],
    correct: 1,
  },
  {
    prompt: {
      en: '"Alert: Rs. 340 debited from A/c XX4821 via UPI to City Bakery. Never share OTP or PIN."',
      ta: '"தகவல்: XX4821 கணக்கிலிருந்து ரூ.340 டெபிட் ஆனது. OTP/PIN பகிர வேண்டாம்."',
      hi: '"सूचना: खाते XX4821 से 340 रुपये डेबिट हुए। ओटीपी या पिन साझा न करें।"',
    },
    options: ['OTP Theft Attempt', 'Phishing Attack', 'Routine Legitimate Debit Alert'],
    correct: 2,
  },
];

export function ScamExplainerPage() {
  const { t, lang } = useApp();
  const [patterns, setPatterns] = useState<ScamPatternItem[]>([]);
  const [openId, setOpenId] = useState<string>('fake-kyc');
  const [loading, setLoading] = useState(true);

  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    api
      .getScamPatterns()
      .then((res) => setPatterns(res.patterns))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const currentQuiz = QUIZ_QUESTIONS[quizIdx];

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.explainer.title}
        </h1>
        <p className="mt-1 text-sm text-[#B8C7CC]">{t.explainer.subtitle}</p>
      </div>

      {/* 10 Scam Pattern Accordion / Cards */}
      {loading ? (
        <p className="text-sm text-[#B8C7CC]">{t.common.loading}</p>
      ) : (
        <div className="space-y-3">
          {patterns.map((item, idx) => {
            const expanded = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-[#1C2B32] border border-[#30434A] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.24)] overflow-hidden hover:border-[#00A878]/50 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? '' : item.id)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#17232B]/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono text-xs font-semibold text-[#A7F3D0] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display text-base font-semibold text-white">
                        {item.title[lang]}
                      </h2>
                      <p className="text-xs text-[#B8C7CC] truncate mt-0.5">
                        {item.description[lang]}
                      </p>
                    </div>
                  </div>
                  {expanded ? (
                    <ChevronUp className="w-4 h-4 text-[#B8C7CC] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#B8C7CC] shrink-0" />
                  )}
                </button>

                {expanded && (
                  <div className="px-6 pb-6 pt-2 border-t border-[#30434A]/60 space-y-4">
                    <p className="text-sm text-[#B8C7CC] leading-relaxed">
                      {item.description[lang]}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div>
                        <h3 className="text-xs font-semibold text-white mb-1.5">
                          {t.explainer.howItWorks}
                        </h3>
                        <p className="text-xs text-[#B8C7CC] leading-relaxed">
                          {item.howItWorks[lang]}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold text-white mb-1.5">
                          {t.explainer.warningSigns}
                        </h3>
                        <ul className="space-y-1 text-xs text-[#B8C7CC]">
                          {item.warningSigns[lang].map((w) => (
                            <li key={w}>· {w}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold text-white mb-1.5">
                          {t.explainer.prevention}
                        </h3>
                        <ul className="space-y-1 text-xs text-[#B8C7CC]">
                          {item.preventionTips[lang].map((p) => (
                            <li key={p}>· {p}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#17232B] border border-[#30434A] px-4 py-3 text-xs font-mono text-[#B8C7CC]">
                      {item.example}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Interactive Identify the Scam Quiz */}
      <section className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-5 h-5 text-[#00C897]" />
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              {t.explainer.quizTitle}
            </h2>
            <p className="text-xs text-[#B8C7CC]">
              {t.explainer.quizSubtitle} · {quizIdx + 1} / {QUIZ_QUESTIONS.length}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-[#17232B] border border-[#30434A] p-4 text-sm text-white">
          {currentQuiz.prompt[lang]}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {currentQuiz.options.map((opt, idx) => {
            const active = selectedOpt === idx;
            const isCorrect = idx === currentQuiz.correct;
            let cls = 'border-[#30434A] bg-[#17232B] text-white hover:border-[#00C897]';
            if (revealed) {
              if (isCorrect) cls = 'border-[#16A34A] bg-[#16A34A]/14 text-[#86EFAC]';
              else if (active) cls = 'border-[#EF4444] bg-[#EF4444]/12 text-[#FCA5A5]';
            } else if (active) {
              cls = 'border-[#00A878] bg-[#00A878]/20 text-white';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={revealed}
                onClick={() => setSelectedOpt(idx)}
                className={`p-3.5 text-sm font-medium text-left rounded-lg border transition-colors cursor-pointer disabled:cursor-default ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {!revealed ? (
            <button
              type="button"
              disabled={selectedOpt === null}
              onClick={() => setRevealed(true)}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors cursor-pointer disabled:opacity-50"
            >
              {t.explainer.checkAnswer}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setQuizIdx((prev) => (prev + 1) % QUIZ_QUESTIONS.length);
                setSelectedOpt(null);
                setRevealed(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>{t.explainer.nextQuestion}</span>
            </button>
          )}
          {revealed && (
            <span
              className={`text-sm font-semibold ${
                selectedOpt === currentQuiz.correct ? 'text-[#4ADE80]' : 'text-[#F87171]'
              }`}
            >
              {selectedOpt === currentQuiz.correct ? t.learning.correct : t.learning.incorrect}
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
