import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, GraduationCap, XCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { LearningProgress, LearningScenario } from '../types';

export function LearningCentrePage() {
  const { t, lang, user, showToast } = useApp();

  const [scenarios, setScenarios] = useState<LearningScenario[]>([]);
  const [progress, setProgress] = useState<LearningProgress | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    correctIndex: number;
    explanation: string;
    learningPoints: string[];
  } | null>(null);

  const loadProgress = useCallback(async () => {
    if (!user) {
      setProgress(null);
      return;
    }
    try {
      const p = await api.getLearningProgress();
      setProgress(p);
    } catch {
      // ignore if offline
    }
  }, [user]);

  useEffect(() => {
    api
      .getLearningScenarios()
      .then((res) => setScenarios(res.scenarios))
      .catch(() => {});
  }, []);

  useEffect(() => {
    void loadProgress();
  }, [loadProgress]);

  const current = scenarios[activeIndex];
  const completedIds = new Set(progress?.completed.map((c) => c.scenarioId) ?? []);

  const handleSelectScenario = (idx: number) => {
    setActiveIndex(idx);
    setSelected(null);
    setFeedback(null);
  };

  const handleSubmit = async () => {
    if (!current || selected === null) return;
    if (user) {
      try {
        const res = await api.submitLearningAnswer({
          scenarioId: current.id,
          selectedAnswer: selected,
        });
        setFeedback({
          isCorrect: res.isCorrect,
          correctIndex: res.correctIndex,
          explanation: res.explanation[lang],
          learningPoints: res.learningPoints[lang],
        });
        await loadProgress();
      } catch (err) {
        showToast(err instanceof Error ? err.message : t.common.error, 'error');
      }
    } else {
      setFeedback({
        isCorrect: selected === current.correctIndex,
        correctIndex: current.correctIndex,
        explanation: current.explanation[lang],
        learningPoints: current.learningPoints[lang],
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.learning.title}
        </h1>
        <p className="mt-1 text-sm text-[#B8C7CC]">{t.learning.subtitle}</p>
      </div>

      {/* Progress Strip */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-4">
          <p className="text-xs text-[#B8C7CC]">{t.learning.completedLabel}</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
            {progress ? `${progress.completedCount} / ${progress.totalScenarios}` : `0 / ${scenarios.length || 10}`}
          </p>
        </div>
        <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-4">
          <p className="text-xs text-[#B8C7CC]">{t.learning.accuracyLabel}</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#4ADE80] tabular-nums">
            {progress?.correctCount ?? 0}
          </p>
        </div>
        <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-4">
          <p className="text-xs text-[#B8C7CC]">{t.learning.pointsLabel}</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#A7F3D0] tabular-nums">
            {progress?.totalPoints ?? 0}
          </p>
        </div>
      </div>

      {!user && (
        <p className="text-xs text-[#B8C7CC] bg-[#1C2B32] border border-[#30434A] rounded-lg px-4 py-2.5">
          {t.learning.signInProgress}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Scenario Picker List */}
        <aside className="lg:col-span-4 bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-4 space-y-1.5 max-h-[540px] overflow-y-auto">
          {scenarios.map((s, idx) => {
            const done = completedIds.has(s.id);
            const isActive = idx === activeIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectScenario(idx)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg flex items-center justify-between gap-2 text-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#00A878] text-[#101820]'
                    : 'hover:bg-[#17232B] text-[#B8C7CC]'
                }`}
              >
                <span className="truncate">
                  <span className={`font-mono text-xs mr-2 ${isActive ? 'text-[#101820]/75' : 'text-[#8FA2A9]'}`}>
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  {s.title[lang]}
                </span>
                {done && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#101820]' : 'text-[#4ADE80]'}`}
                  />
                )}
              </button>
            );
          })}
        </aside>

        {/* Active Scenario Card */}
        <div className="lg:col-span-8 bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-5">
          {current ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#B8C7CC] mb-1">
                    {activeIndex + 1} / {scenarios.length} · {current.points} pts
                  </p>
                  <h2 className="font-display text-xl font-bold text-white">
                    {current.title[lang]}
                  </h2>
                </div>
                <GraduationCap className="w-6 h-6 text-[#00C897] shrink-0" />
              </div>

              <div className="rounded-lg bg-[#17232B] border border-[#30434A] p-4 text-sm text-white leading-relaxed">
                {current.situation[lang]}
              </div>

              <p className="text-sm font-semibold text-white">{current.question[lang]}</p>

              <div className="space-y-2.5">
                {current.options[lang].map((opt, idx) => {
                  const isSelected = selected === idx;
                  let style = 'border-[#30434A] bg-[#17232B] hover:border-[#00C897] text-white';
                  if (feedback) {
                    if (idx === feedback.correctIndex) {
                      style = 'border-[#16A34A] bg-[#16A34A]/14 text-[#86EFAC]';
                    } else if (isSelected && !feedback.isCorrect) {
                      style = 'border-[#EF4444] bg-[#EF4444]/12 text-[#FCA5A5]';
                    }
                  } else if (isSelected) {
                    style = 'border-[#00A878] bg-[#00A878]/20 text-white';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => setSelected(idx)}
                      className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer disabled:cursor-default ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {!feedback ? (
                <button
                  type="button"
                  disabled={selected === null}
                  onClick={() => void handleSubmit()}
                  className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {t.learning.submitAnswer}
                </button>
              ) : (
                <div className="rounded-xl border border-[#30434A] bg-[#17232B] p-5 space-y-3">
                  <div
                    className={`flex items-center gap-2 font-semibold text-sm ${
                      feedback.isCorrect ? 'text-[#4ADE80]' : 'text-[#F87171]'
                    }`}
                  >
                    {feedback.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <XCircle className="w-5 h-5" />
                    )}
                    <span>
                      {feedback.isCorrect ? t.learning.correct : t.learning.incorrect}
                    </span>
                  </div>
                  <p className="text-sm text-[#B8C7CC] leading-relaxed">{feedback.explanation}</p>
                  <div>
                    <h3 className="text-xs font-semibold text-white mb-1">
                      {t.learning.keyTakeaways}
                    </h3>
                    <ul className="space-y-1 text-xs text-[#B8C7CC]">
                      {feedback.learningPoints.map((pt) => (
                        <li key={pt}>· {pt}</li>
                      ))}
                    </ul>
                  </div>
                  {activeIndex < scenarios.length - 1 && (
                    <button
                      type="button"
                      onClick={() => handleSelectScenario(activeIndex + 1)}
                      className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] cursor-pointer"
                    >
                      {t.explainer.nextQuestion}
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            <p className="text-sm text-[#B8C7CC]">{t.common.loading}</p>
          )}
        </div>
      </div>
    </div>
  );
}
