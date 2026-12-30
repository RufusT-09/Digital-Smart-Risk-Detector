<<<<<<< HEAD
=======
import { useState } from 'react';
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
import {
  AlertTriangle,
  BookmarkCheck,
  BookmarkPlus,
<<<<<<< HEAD
  CheckCircle2,
  Info,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import type { AnalysisResult } from '../types';
=======
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Gift,
  HelpCircle,
  Info,
  KeyRound,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  UserX,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import type { AnalysisResult, RiskFactorKey } from '../types';

const FACTOR_ICONS: Record<RiskFactorKey, typeof Clock> = {
  urgency_pressure: Clock,
  unknown_sender: UserX,
  credential_request: KeyRound,
  suspicious_payment: QrCode,
  fake_claims: Gift,
  emotional_manipulation: Brain,
};
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)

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
<<<<<<< HEAD
=======
  const [breakdownOpen, setBreakdownOpen] = useState(true);
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)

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
<<<<<<< HEAD
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (Math.max(0, Math.min(100, result.risk_score)) / 100) * circumference;

  const detectedEmotions = result.emotional_tactics.filter((e) => e.detected);
=======
  const clampedScore = Math.max(0, Math.min(100, result.risk_score));
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedScore / 100) * circumference;

  const detectedEmotions = result.emotional_tactics.filter((e) => e.detected);
  const breakdown = result.risk_breakdown;
  const factorSubtotal = breakdown
    ? breakdown.factors.reduce((sum, f) => sum + f.contribution_points, 0)
    : 0;
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)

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
<<<<<<< HEAD
                  {result.risk_score}
=======
                  {clampedScore}
>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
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

<<<<<<< HEAD
=======
        {/* Explainable AI Risk Score Section */}
        {breakdown && (
          <section
            aria-labelledby="explainable-risk-heading"
            className="rounded-xl bg-[#101820]/70 border border-[#00A878]/35 overflow-hidden"
          >
            <div className="px-4 sm:px-5 py-4 border-b border-[#30434A] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-[#00A878]/15 border border-[#00A878]/35 flex items-center justify-center text-[#00C897] shrink-0">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3
                    id="explainable-risk-heading"
                    className="font-display text-base font-bold text-white"
                  >
                    {t.result.explainTitle}
                  </h3>
                  <p className="text-xs text-[#B8C7CC] mt-0.5 leading-relaxed">
                    {t.result.explainSubtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBreakdownOpen((prev) => !prev)}
                aria-expanded={breakdownOpen}
                className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-[#A7F3D0] hover:border-[#00A878]/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{breakdownOpen ? t.result.hideBreakdown : t.result.showBreakdown}</span>
                {breakdownOpen ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {breakdownOpen && (
              <div className="p-4 sm:p-5 space-y-5">
                {/* 0–100 Risk Band Meter */}
                <div className="space-y-2">
                  <div className="relative h-3 rounded-full overflow-hidden flex border border-[#30434A]">
                    <div className="h-full bg-[#16A34A]/70" style={{ width: '34%' }} />
                    <div className="h-full bg-[#F59E0B]/75" style={{ width: '34%' }} />
                    <div className="h-full bg-[#EF4444]/80" style={{ width: '32%' }} />
                    <div
                      className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] -translate-x-1/2"
                      style={{ left: `${clampedScore}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-medium tabular-nums">
                    <span className="text-[#4ADE80]">{t.result.bandLow}</span>
                    <span className="text-[#FBBF24]">{t.result.bandMedium}</span>
                    <span className="text-[#F87171]">{t.result.bandHigh}</span>
                  </div>
                </div>

                {/* Why this score was assigned */}
                <div className="rounded-lg bg-[#17232B] border border-[#30434A] p-3.5">
                  <p className="text-xs font-semibold text-[#A7F3D0] mb-1">
                    {t.result.whyScoreTitle}
                  </p>
                  <p className="text-sm text-white/95 leading-relaxed">{breakdown.rationale}</p>
                </div>

                {/* Factor-by-factor contribution */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B8C7CC] mb-3">
                    {t.result.factorBreakdownTitle}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {breakdown.factors.map((factor) => {
                      const FactorIcon = FACTOR_ICONS[factor.key] || Info;
                      const isDetected = factor.status === 'detected';
                      const isUncertain = factor.status === 'uncertain';
                      const isQualitativeOnly =
                        isDetected &&
                        factor.key === 'emotional_manipulation' &&
                        factor.contribution_points === 0;

                      const barPct =
                        factor.contribution_points > 0
                          ? Math.min(
                              100,
                              Math.round((factor.contribution_points / Math.max(1, factor.max_points)) * 100)
                            )
                          : isQualitativeOnly
                            ? 45
                            : 0;

                      const statusColor = isDetected
                        ? factor.contribution_points >= 25
                          ? 'text-[#F87171]'
                          : 'text-[#FBBF24]'
                        : isUncertain
                          ? 'text-[#A7F3D0]'
                          : 'text-[#8FA2A9]';

                      const barColor = isDetected
                        ? factor.contribution_points >= 25
                          ? 'bg-[#EF4444]'
                          : 'bg-[#F59E0B]'
                        : isUncertain
                          ? 'bg-[#00A878]/50'
                          : 'bg-[#30434A]';

                      const statusLabel = isDetected
                        ? t.result.statusDetected
                        : isUncertain
                          ? t.result.statusUncertain
                          : t.result.statusNotDetected;

                      return (
                        <div
                          key={factor.key}
                          className={`rounded-lg border p-3.5 space-y-2.5 transition-colors ${
                            isDetected
                              ? 'bg-[#17232B] border-[#00A878]/40'
                              : isUncertain
                                ? 'bg-[#17232B]/80 border-[#30434A] border-dashed'
                                : 'bg-[#17232B]/55 border-[#30434A]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <FactorIcon
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isDetected ? 'text-[#00C897]' : isUncertain ? 'text-[#A7F3D0]' : 'text-[#8FA2A9]'
                                }`}
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-white leading-snug">
                                  {factor.label}
                                </p>
                                <span className={`inline-block text-[11px] font-semibold mt-0.5 ${statusColor}`}>
                                  {statusLabel}
                                </span>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <span className="font-mono text-sm font-semibold text-white tabular-nums">
                                {isQualitativeOnly
                                  ? t.result.qualitativeLabel
                                  : `${factor.contribution_points > 0 ? '+' : ''}${factor.contribution_points} ${t.result.pointsSuffix}`}
                              </span>
                              {factor.share_percent > 0 && (
                                <span className="block text-[10px] text-[#B8C7CC] tabular-nums">
                                  {factor.share_percent}% {t.result.shareOfScore}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="h-1.5 w-full rounded-full bg-[#101820] overflow-hidden border border-[#30434A]/60">
                            <div
                              className={`h-full rounded-full transition-[width] duration-300 ${barColor}`}
                              style={{ width: `${barPct}%` }}
                            />
                          </div>

                          <p className="text-xs text-[#B8C7CC] leading-relaxed">{factor.reason}</p>

                          {factor.evidence.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {factor.evidence.map((ev, i) => (
                                <span
                                  key={`${factor.key}-ev-${i}`}
                                  className="text-[11px] font-mono text-[#A7F3D0] bg-[#101820] border border-[#30434A] rounded px-2 py-0.5 max-w-full truncate"
                                  title={ev}
                                >
                                  “{ev}”
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Transparent Score Reconciliation */}
                <div className="rounded-lg bg-[#17232B] border border-[#30434A] p-3.5 space-y-2">
                  <p className="text-xs font-semibold text-white">{t.result.reconciliationTitle}</p>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-4 text-[#B8C7CC]">
                      <span>{t.result.factorSubtotal}</span>
                      <span className="font-mono text-white tabular-nums">
                        {factorSubtotal} {t.result.pointsSuffix}
                      </span>
                    </div>
                    {breakdown.score_adjustments.map((adj) => (
                      <div
                        key={adj.id}
                        className="flex items-center justify-between gap-4 text-[#B8C7CC]"
                      >
                        <span>{adj.label}</span>
                        <span
                          className={`font-mono tabular-nums ${
                            adj.points > 0
                              ? 'text-[#FBBF24]'
                              : adj.points < 0
                                ? 'text-[#4ADE80]'
                                : 'text-white'
                          }`}
                        >
                          {adj.points > 0 ? `+${adj.points}` : adj.points} {t.result.pointsSuffix}
                        </span>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-[#30434A] flex items-center justify-between gap-4 font-semibold">
                      <span className="text-white">{t.result.finalTotal}</span>
                      <span className={`font-mono text-sm tabular-nums ${riskConfig.text}`}>
                        {breakdown.overall_score} / 100 · {riskConfig.label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Detected Warnings vs Uncertain Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-lg bg-[#EF4444]/8 border border-[#EF4444]/35 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#FCA5A5]">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{t.result.detectedWarningsTitle}</span>
                    </div>
                    {breakdown.detected_warnings.length > 0 ? (
                      <ul className="space-y-1.5 text-xs text-[#E2E8F0] leading-relaxed">
                        {breakdown.detected_warnings.map((w, idx) => (
                          <li key={`dw-${idx}`} className="flex items-start gap-2">
                            <span className="text-[#F87171] font-bold shrink-0">•</span>
                            <span>{w}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-[#B8C7CC] leading-relaxed">
                        {t.result.noDetectedWarnings}
                      </p>
                    )}
                  </div>

                  <div className="rounded-lg bg-[#F59E0B]/8 border border-[#F59E0B]/35 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#FCD34D]">
                      <HelpCircle className="w-4 h-4 shrink-0" />
                      <span>{t.result.uncertainInfoTitle}</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#E2E8F0] leading-relaxed">
                      {breakdown.uncertain_items.map((u, idx) => (
                        <li key={`ui-${idx}`} className="flex items-start gap-2">
                          <span className="text-[#FBBF24] font-bold shrink-0">?</span>
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

>>>>>>> 0778c16 (Adding feature : Explainable Risk Score)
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
