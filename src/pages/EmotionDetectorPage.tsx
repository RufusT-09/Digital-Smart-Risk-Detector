import { useState } from 'react';
import { AlertCircle, Brain, CheckCircle2, Loader2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { EmotionCategory, EmotionalTacticResult } from '../types';

const EMOTION_SAMPLES = [
  {
    id: 'threat',
    label: 'Account Block Threat',
    tag: 'Fear · Urgency · Authority',
    text: 'Your account will be blocked in five minutes. Pay the verification fee immediately or legal action will be initiated by our bank compliance officer.',
  },
  {
    id: 'digital-arrest',
    label: 'Digital Arrest Call',
    tag: 'Fear · Authority · Threat',
    text: 'Cyber Crime cell linked your Aadhaar to an illegal parcel. Stay on this video call and transfer Rs. 15,000 immediately or an arrest warrant will be issued.',
  },
  {
    id: 'reward',
    label: 'Lottery Cashback Lure',
    tag: 'Reward · Urgency',
    text: 'Congratulations! You won a Rs. 25,000 lucky draw cashback prize. Claim within 10 minutes by paying a Rs. 199 processing fee before your voucher expires.',
  },
  {
    id: 'safe',
    label: 'Legitimate Bank Alert',
    tag: 'Control sample (low pressure)',
    text: 'Alert: Rs. 540.00 debited from A/c XX4821 via UPI to FreshBasket Grocery. Never share OTP or PIN with anyone.',
  },
];

const SAMPLE_TEXT = EMOTION_SAMPLES[0].text;

const ALL_CATEGORIES: EmotionCategory[] = [
  'Fear',
  'Urgency',
  'Reward',
  'Authority',
  'Trust',
  'Threat',
];

export function EmotionDetectorPage() {
  const { t, lang } = useApp();
  const [text, setText] = useState(SAMPLE_TEXT);
  const [selectedSample, setSelectedSample] = useState<string>(EMOTION_SAMPLES[0].id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [tactics, setTactics] = useState<EmotionalTacticResult[] | null>(null);
  const [riskScore, setRiskScore] = useState<number | null>(null);

  const handleDetect = async () => {
    if (text.trim().length < 5) {
      setError('Please enter a message with at least 5 characters.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await api.analyzeMessage({
        text: text.trim(),
        explanationLanguage: lang,
        scanType: 'emotion',
        saveToHistory: false,
      });
      setTactics(res.result.emotional_tactics);
      setRiskScore(res.result.risk_score);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.emotions.title}
        </h1>
        <p className="mt-1 text-sm text-[#B8C7CC]">{t.emotions.subtitle}</p>
      </div>

      {/* Curated Sample Prompt Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {EMOTION_SAMPLES.map((sample) => {
          const active = selectedSample === sample.id;
          return (
            <button
              key={sample.id}
              type="button"
              onClick={() => {
                setText(sample.text);
                setSelectedSample(sample.id);
                setTactics(null);
                setRiskScore(null);
              }}
              className={`text-left rounded-xl border p-3.5 transition-all duration-150 cursor-pointer ${
                active
                  ? 'bg-[#1C2B32] border-[#00C897]'
                  : 'bg-[#17232B] border-[#30434A] hover:border-[#00A878]/60 hover:bg-[#1C2B32]/80'
              }`}
            >
              <p className="text-xs font-semibold text-white">{sample.label}</p>
              <p className="text-[11px] text-[#A7F3D0] mt-0.5">{sample.tag}</p>
            </button>
          );
        })}
      </div>

      <div className="bg-[#1C2B32] border border-[#30434A] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.28)] p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <label className="text-sm font-semibold text-white">
            {t.emotions.inputLabel}
          </label>
          <button
            type="button"
            onClick={() => {
              setText(SAMPLE_TEXT);
              setSelectedSample(EMOTION_SAMPLES[0].id);
              setTactics(null);
              setRiskScore(null);
            }}
            className="text-xs font-semibold text-[#A7F3D0] hover:underline cursor-pointer"
          >
            {t.emotions.tryExample}
          </button>
        </div>

        <textarea
          rows={4}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSelectedSample('');
          }}
          placeholder={t.analyzer.inputPlaceholder}
          className="w-full p-4 text-sm text-white bg-[#17232B] border border-[#30434A] rounded-xl focus:outline-none focus:border-[#00C897] focus:bg-[#17232B] leading-relaxed"
        />

        {error && <p className="text-sm text-[#F87171]">{error}</p>}

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleDetect}
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-all duration-200 shadow-[0_0_20px_rgba(0,168,120,0.22)] cursor-pointer disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
            <span>{loading ? t.analyzer.analyzing : t.emotions.detectBtn}</span>
          </button>
          {riskScore !== null && (
            <span className="text-sm font-mono font-semibold text-white tabular-nums">
              {t.result.scoreLabel}: {riskScore}/100
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ALL_CATEGORIES.map((category) => {
          const item = tactics?.find((x) => x.category === category);
          const detected = Boolean(item?.detected);
          return (
            <div
              key={category}
              className={`rounded-xl border p-5 transition-colors ${
                item
                  ? detected
                    ? 'bg-[#EF4444]/12 border-[#EF4444]/40'
                    : 'bg-[#17232B] border-[#30434A]'
                  : 'bg-[#17232B] border-[#30434A]'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h2 className="font-display text-base font-semibold text-white">
                  {t.emotions.categories[category]}
                </h2>
                {item && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      detected ? 'text-[#F87171]' : 'text-[#4ADE80]'
                    }`}
                  >
                    {detected ? (
                      <AlertCircle className="w-3.5 h-3.5" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    {detected ? t.result.detected : t.result.notDetected}
                  </span>
                )}
              </div>

              {item ? (
                <div className="space-y-2 text-xs text-[#B8C7CC] leading-relaxed">
                  {detected && item.snippet && (
                    <p className="font-mono text-[11px] bg-[#17232B] border border-[#EF4444]/30 rounded p-2 text-[#FCA5A5]">
                      “{item.snippet}”
                    </p>
                  )}
                  <p>{item.explanation}</p>
                  <p className="text-[#B8C7CC]">
                    <strong className="text-[#B8C7CC]">{t.result.whySuspicious}:</strong>{' '}
                    {item.whySuspicious}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#B8C7CC] leading-relaxed">
                  Run detection above to inspect whether this psychological tactic appears in the text.
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
