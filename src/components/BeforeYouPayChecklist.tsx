import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

type ChecklistAnswer = 'YES' | 'NO' | 'NOT_SURE';

// Which answer represents a risk for each question id.
const RISKY_ANSWER_MAP: Record<string, 'YES' | 'NO'> = {
  know_recipient: 'NO',
  verified_source: 'NO',
  understand_reason: 'NO',
  pressured: 'YES',
  asked_secret: 'YES',
  trusted_qr: 'NO',
  verified_claim: 'NO',
};

export function BeforeYouPayChecklist() {
  const { t } = useApp();
  const [answers, setAnswers] = useState<Record<string, ChecklistAnswer>>({});

  const questions = t.dashboard.checklist.questions;
  const totalCount = questions.length;
  const answeredCount = Object.keys(answers).length;
  const allCompleted = answeredCount === totalCount;
  const progressPct = Math.round((answeredCount / Math.max(1, totalCount)) * 100);

  const summary = useMemo(() => {
    let risky = 0;
    let unsure = 0;
    let safe = 0;
    const flagged: Array<{
      id: string;
      text: string;
      answer: ChecklistAnswer;
      severity: 'risk' | 'caution';
      explanation: string;
    }> = [];

    for (const q of questions) {
      const ans = answers[q.id];
      if (!ans) continue;
      const riskyVal = RISKY_ANSWER_MAP[q.id];
      if (ans === riskyVal) {
        risky += 1;
        flagged.push({
          id: q.id,
          text: q.text,
          answer: ans,
          severity: 'risk',
          explanation: q.riskExplanation,
        });
      } else if (ans === 'NOT_SURE') {
        unsure += 1;
        flagged.push({
          id: q.id,
          text: q.text,
          answer: ans,
          severity: 'caution',
          explanation: q.unsureExplanation,
        });
      } else {
        safe += 1;
      }
    }

    const secretAskedRisky = answers.asked_secret === 'YES';
    const pressuredRisky = answers.pressured === 'YES';

    let recommendation: 'VERIFY_FIRST' | 'BE_CAUTIOUS' | 'REVIEW_BEFORE_PAYING' =
      'REVIEW_BEFORE_PAYING';
    if (
      secretAskedRisky ||
      risky >= 2 ||
      (pressuredRisky && (risky >= 1 || unsure >= 1))
    ) {
      recommendation = 'VERIFY_FIRST';
    } else if (risky >= 1 || unsure >= 2 || answers.asked_secret === 'NOT_SURE') {
      recommendation = 'BE_CAUTIOUS';
    }

    return { risky, unsure, safe, flagged, recommendation };
  }, [answers, questions]);

  const setAnswer = (id: string, value: ChecklistAnswer) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  const recConfig = {
    VERIFY_FIRST: {
      title: t.dashboard.checklist.recVerifyFirst,
      desc: t.dashboard.checklist.recVerifyFirstDesc,
      bg: 'bg-[#EF4444]/12 border-[#EF4444]/45',
      text: 'text-[#FCA5A5]',
      Icon: ShieldAlert,
    },
    BE_CAUTIOUS: {
      title: t.dashboard.checklist.recBeCautious,
      desc: t.dashboard.checklist.recBeCautiousDesc,
      bg: 'bg-[#F59E0B]/12 border-[#F59E0B]/45',
      text: 'text-[#FCD34D]',
      Icon: AlertTriangle,
    },
    REVIEW_BEFORE_PAYING: {
      title: t.dashboard.checklist.recReviewBeforePaying,
      desc: t.dashboard.checklist.recReviewBeforePayingDesc,
      bg: 'bg-[#16A34A]/12 border-[#16A34A]/45',
      text: 'text-[#4ADE80]',
      Icon: ShieldCheck,
    },
  }[summary.recommendation];

  const RecIcon = recConfig.Icon;

  const optionLabel = (ans: ChecklistAnswer) => {
    if (ans === 'YES') return t.dashboard.checklist.yes;
    if (ans === 'NO') return t.dashboard.checklist.no;
    return t.dashboard.checklist.notSure;
  };

  return (
    <section
      aria-labelledby="before-you-pay-heading"
      className="bg-[#1C2B32] border border-[#30434A] rounded-xl overflow-hidden shadow-[0_8px_28px_rgba(0,0,0,0.28)]"
    >
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-[#30434A] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-[#00A878]/15 border border-[#00A878]/35 flex items-center justify-center text-[#00C897] shrink-0">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2
              id="before-you-pay-heading"
              className="font-display text-lg font-bold text-white tracking-tight"
            >
              {t.dashboard.checklist.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#B8C7CC] mt-1 leading-relaxed">
              {t.dashboard.checklist.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          disabled={answeredCount === 0}
          className="inline-flex items-center gap-1.5 self-start px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-[#B8C7CC] hover:text-white hover:border-[#00A878]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.dashboard.checklist.resetBtn}</span>
        </button>
      </div>

      {/* Progress Strip */}
      <div className="px-5 sm:px-6 pt-4 pb-2 flex items-center gap-4">
        <div className="flex-1 h-2 rounded-full bg-[#101820] border border-[#30434A]/60 overflow-hidden">
          <div
            className="h-full bg-[#00C897] transition-[width] duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <span className="font-mono text-xs text-[#A7F3D0] tabular-nums whitespace-nowrap shrink-0">
          {answeredCount} / {totalCount} {t.dashboard.checklist.progressLabel}
        </span>
      </div>

      {/* Questions List */}
      <div className="p-5 sm:p-6 space-y-3">
        {questions.map((q, idx) => {
          const selected = answers[q.id];
          const riskyVal = RISKY_ANSWER_MAP[q.id];
          const isRisk = selected === riskyVal;
          const isUnsure = selected === 'NOT_SURE';
          const isSafe = Boolean(selected) && !isRisk && !isUnsure;

          const rowBorder = isRisk
            ? 'border-[#EF4444]/50 bg-[#EF4444]/8'
            : isUnsure
              ? 'border-[#F59E0B]/45 bg-[#F59E0B]/8'
              : isSafe
                ? 'border-[#00A878]/40 bg-[#17232B]'
                : 'border-[#30434A] bg-[#17232B]';

          return (
            <div
              key={q.id}
              className={`rounded-lg border p-4 transition-colors ${rowBorder}`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="font-mono text-xs font-semibold text-[#A7F3D0] mt-0.5 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white leading-snug">{q.text}</p>
                    {isRisk && (
                      <p className="mt-1.5 text-xs text-[#FCA5A5] flex items-start gap-1.5 leading-relaxed">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          <strong>{t.dashboard.checklist.riskTag}:</strong> {q.riskExplanation}
                        </span>
                      </p>
                    )}
                    {isUnsure && (
                      <p className="mt-1.5 text-xs text-[#FCD34D] flex items-start gap-1.5 leading-relaxed">
                        <HelpCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          <strong>{t.dashboard.checklist.cautionTag}:</strong> {q.unsureExplanation}
                        </span>
                      </p>
                    )}
                    {isSafe && (
                      <p className="mt-1.5 text-xs text-[#A7F3D0] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.dashboard.checklist.safeTag}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* YES / NO / NOT SURE Selector */}
                <div
                  className="flex items-center gap-1.5 shrink-0 self-start md:self-center"
                  role="group"
                  aria-label={q.text}
                >
                  {(['YES', 'NO', 'NOT_SURE'] as ChecklistAnswer[]).map((val) => {
                    const active = selected === val;
                    let activeClass = 'bg-[#00A878] text-[#101820] border-[#00A878]';
                    if (val === riskyVal) {
                      activeClass = 'bg-[#EF4444] text-white border-[#EF4444]';
                    } else if (val === 'NOT_SURE') {
                      activeClass = 'bg-[#F59E0B] text-[#101820] border-[#F59E0B]';
                    }

                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAnswer(q.id, val)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 text-[11px] font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? activeClass
                            : 'bg-[#101820] text-[#B8C7CC] border-[#30434A] hover:text-white hover:border-[#00C897]/50'
                        }`}
                      >
                        {optionLabel(val)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}

        {/* Persistent Safety Reminder (never collects PIN/OTP/password) */}
        <div className="rounded-lg bg-[#00A878]/10 border border-[#00A878]/35 p-4 flex items-start gap-3 mt-4">
          <Lock className="w-4 h-4 text-[#00C897] shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-[#A7F3D0]">{t.dashboard.checklist.reminderTitle}</p>
            <p className="text-[#E2E8F0] mt-0.5">{t.dashboard.checklist.reminderText}</p>
          </div>
        </div>

        {/* Summary Output */}
        {allCompleted ? (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border p-5 space-y-4 mt-4 ${recConfig.bg}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <RecIcon className={`w-6 h-6 shrink-0 mt-0.5 ${recConfig.text}`} />
                <div>
                  <p className="text-xs font-semibold text-[#B8C7CC]">
                    {t.dashboard.checklist.summaryTitle}
                  </p>
                  <h3 className={`font-display text-xl font-bold mt-0.5 ${recConfig.text}`}>
                    {recConfig.title}
                  </h3>
                  <p className="text-sm text-white/90 mt-1.5 leading-relaxed">
                    {recConfig.desc}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 shrink-0 text-center">
                <div className="rounded-lg bg-[#101820]/80 border border-[#30434A] px-3 py-2">
                  <p className="font-mono text-lg font-bold text-[#F87171] tabular-nums">
                    {summary.risky}
                  </p>
                  <p className="text-[10px] text-[#B8C7CC] whitespace-nowrap">
                    {t.dashboard.checklist.riskyCount}
                  </p>
                </div>
                <div className="rounded-lg bg-[#101820]/80 border border-[#30434A] px-3 py-2">
                  <p className="font-mono text-lg font-bold text-[#FBBF24] tabular-nums">
                    {summary.unsure}
                  </p>
                  <p className="text-[10px] text-[#B8C7CC] whitespace-nowrap">
                    {t.dashboard.checklist.unsureCount}
                  </p>
                </div>
                <div className="rounded-lg bg-[#101820]/80 border border-[#30434A] px-3 py-2">
                  <p className="font-mono text-lg font-bold text-[#4ADE80] tabular-nums">
                    {summary.safe}
                  </p>
                  <p className="text-[10px] text-[#B8C7CC] whitespace-nowrap">
                    {t.dashboard.checklist.safeCount}
                  </p>
                </div>
              </div>
            </div>

            {summary.flagged.length > 0 ? (
              <div className="rounded-lg bg-[#101820]/70 border border-[#30434A] p-4 space-y-2.5">
                <p className="text-xs font-semibold text-white">
                  {t.dashboard.checklist.flaggedTitle}
                </p>
                <ul className="space-y-2">
                  {summary.flagged.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-2.5 text-xs leading-relaxed"
                    >
                      <span
                        className={`font-mono font-bold shrink-0 px-1.5 py-0.5 rounded text-[10px] ${
                          item.severity === 'risk'
                            ? 'bg-[#EF4444]/20 text-[#FCA5A5]'
                            : 'bg-[#F59E0B]/20 text-[#FCD34D]'
                        }`}
                      >
                        {optionLabel(item.answer)}
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-white">{item.text}</p>
                        <p className="text-[#B8C7CC] mt-0.5">{item.explanation}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-xs text-[#E2E8F0] leading-relaxed bg-[#101820]/50 border border-[#30434A] rounded-lg px-3.5 py-2.5">
                {t.dashboard.checklist.noFlagsNote}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/analyzer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors whitespace-nowrap"
              >
                <span>{t.dashboard.actionMessage}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/circle"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-white hover:border-[#00A878]/60 transition-colors whitespace-nowrap"
              >
                <span>{t.nav.circle}</span>
              </Link>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg text-[#A7F3D0] hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.dashboard.checklist.resetBtn}</span>
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs text-[#8FA2A9] pt-1">
            {t.dashboard.checklist.completePrompt}
          </p>
        )}
      </div>
    </section>
  );
}
