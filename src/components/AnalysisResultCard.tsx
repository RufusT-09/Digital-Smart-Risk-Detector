import {
  AlertTriangle,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  Info,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import type { AnalysisResult } from '../types';

export function AnalysisResultCard({
  result,
  onSave,
  saving = false,
  saved = false,
  canSave = true,
  saveHint,
}: {
  result: AnalysisResult;
  onSave?: () => void;
  saving?: boolean;
  saved?: boolean;
  canSave?: boolean;
  saveHint?: string;
}) {
  const { t } = useApp();

  const riskConfig = {
    HIGH: {
      label: t.result.riskHigh,
      text: 'text-[#F87171]',
      ring: '#EF4444',
      bgSubtle: 'bg-[#EF4444]/12',
      Icon: ShieldAlert,
    },
    MEDIUM: {
      label: t.result.riskMedium,
      text: 'text-[#FBBF24]',
      ring: '#F59E0B',
      bgSubtle: 'bg-[#F59E0B]/12',
      Icon: AlertTriangle,
    },
    LOW: {
      label: t.result.riskLow,
      text: 'text-[#4ADE80]',
      ring: '#16A34A',
      bgSubtle: 'bg-[#16A34A]/12',
      Icon: ShieldCheck,
    },
  }[result.risk_level];

  const RiskIcon = riskConfig.Icon;
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (Math.max(0, Math.min(100, result.risk_score)) / 100) * circumference;

  const detectedEmotions = result.emotional_tactics.filter((e) => e.detected);

  return (
    <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl overflow-hidden shadow-[0_8px_28px_rgba(0,0,0,0.3)]">
      {/* Header score strip */}
      <div className={`p-6 border-b border-[#30434A] ${riskConfig.bgSubtle}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative w-28 h-28 shrink-0">
              <svg viewBox="0 0 108 108" className="w-full h-full -rotate-90" aria-hidden="true">
                <circle
                  cx="54"
                  cy="54"
                  r={radius}
                  fill="none"
                  stroke="#30434A"
                  strokeWidth="9"
                />
                <circle
                  cx="54"
                  cy="54"
                  r={radius}
                  fill="none"
                  stroke={riskConfig.ring}
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  className="transition-[stroke-dashoffset] duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-2xl font-semibold text-white tabular-nums leading-none">
                  {result.risk_score}
                </span>
                <span className="text-xs text-[#B8C7CC] mt-0.5 tabular-nums">/ 100</span>
              </div>
            </div>

            <div className="min-w-0">
              <div className={`flex items-center gap-2 font-display text-lg font-bold ${riskConfig.text}`}>
                <RiskIcon className="w-5 h-5 shrink-0" />
                <span>{riskConfig.label}</span>
              </div>
              <p className="text-sm text-[#B8C7CC] mt-1">{t.result.scoreLabel}</p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#B8C7CC] mt-2">
                <span>
                  {t.result.confidence}: <strong className="text-white">{result.confidence}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {result.engine_mode === 'gemini_ai' ? t.result.engineAi : t.result.engineFallback}
                </span>
              </div>
            </div>
          </div>

          {onSave && (
            <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onSave}
                disabled={saving || saved || !canSave}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                  saved
                    ? 'bg-[#16A34A] text-white'
                    : 'bg-[#00A878] text-[#101820] hover:bg-[#00C897]'
                }`}
              >
                {saved ? (
                  <BookmarkCheck className="w-4 h-4" />
                ) : (
                  <BookmarkPlus className="w-4 h-4" />
                )}
                {saved ? t.analyzer.savedMsg : saving ? t.common.loading : t.analyzer.saveHistoryBtn}
              </button>
              {!canSave && saveHint && (
                <span className="text-xs text-[#B8C7CC]">{saveHint}</span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {result.engine_mode === 'rule_fallback' && result.fallback_reason && (
          <div className="flex items-start gap-2.5 text-xs text-[#B8C7CC] bg-[#17232B] border border-[#30434A] rounded-lg px-3.5 py-2.5">
            <Info className="w-4 h-4 text-[#00C897] shrink-0 mt-0.5" />
            <span>{result.fallback_reason}</span>
          </div>
        )}

        {/* Summary */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-1.5">{t.result.summary}</h3>
          <p className="text-sm text-[#B8C7CC] leading-relaxed">{result.summary}</p>
        </div>

        <hr className="border-[#30434A]/70" />

        {/* Two column breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-semibold text-white mb-2.5">{t.result.indicators}</h3>
            {result.detected_indicators.length > 0 ? (
              <ul className="space-y-2">
                {result.detected_indicators.map((ind, idx) => (
                  <li key={`${ind}-${idx}`} className="flex items-start gap-2 text-sm text-[#B8C7CC]">
                    <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#B8C7CC]">{t.result.notDetected}</p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-2.5">{t.result.warningSigns}</h3>
            <ul className="space-y-2">
              {result.warning_signs.map((sign, idx) => (
                <li key={`${sign}-${idx}`} className="flex items-start gap-2 text-sm text-[#B8C7CC]">
                  <span className="font-mono text-xs text-[#A7F3D0] font-semibold mt-0.5 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-[#30434A]/70" />

        {/* Emotional manipulation summary */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">{t.result.emotions}</h3>
          {detectedEmotions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {detectedEmotions.map((emo) => (
                <div
                  key={emo.category}
                  className="rounded-lg bg-[#17232B] border border-[#30434A] p-4"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-sm font-semibold text-white">
                      {t.emotions.categories[emo.category] || emo.category}
                    </span>
                    <span className="text-xs font-semibold text-[#F87171]">{t.result.detected}</span>
                  </div>
                  {emo.snippet && (
                    <p className="text-xs font-mono text-[#A7F3D0] mb-1.5">
                      “{emo.snippet}”
                    </p>
                  )}
                  <p className="text-xs text-[#B8C7CC] leading-relaxed">{emo.explanation}</p>
                  <p className="text-xs text-[#B8C7CC] mt-1.5">
                    <strong className="text-white">{t.result.whySuspicious}:</strong>{' '}
                    {emo.whySuspicious}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#B8C7CC]">{t.result.notDetected}</p>
          )}
        </div>

        <hr className="border-[#30434A]/70" />

        {/* Recommendations */}
        <div className="rounded-lg bg-[#00A878]/10 border border-[#00A878]/35 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#00C897] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-white mb-1">
                {t.result.recommendations}
              </h3>
              <p className="text-sm text-[#B8C7CC] leading-relaxed">{result.recommendation}</p>
            </div>
          </div>
        </div>

        {/* Honest uncertainty note */}
        <p className="text-xs text-[#B8C7CC] leading-relaxed">
          {result.uncertainty_note || t.result.disclaimer}
        </p>
      </div>
    </div>
  );
}
