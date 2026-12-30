import React from 'react';
import { ArrowLeft, AlertTriangle, Check, HelpCircle } from 'lucide-react';
import type { PermissionAnalysisResult } from '../types/gotcha';

interface PermissionResultViewProps {
  result: PermissionAnalysisResult;
  onBack: () => void;
}

export const PermissionResultView: React.FC<PermissionResultViewProps> = ({ result, onBack }) => {
  return (
    <div className="animate-gotcha-enter mx-auto max-w-5xl px-6 py-10 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Workspace</span>
      </button>

      <div className="flex flex-wrap items-center gap-x-2 text-xs text-violet-300">
        <span>{result.decisionType}</span>
        <span aria-hidden="true">·</span>
        <span>Digital Decision Awareness</span>
      </div>
      <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {result.title}
      </h1>

      <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-200/90">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <p>{result.importantNotice}</p>
      </div>

      <div className="mt-7 rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
        <p className="text-xs font-medium text-violet-300">Supplied Wording</p>
        <blockquote className="mt-2 rounded-lg bg-[#070B16] p-4 font-mono text-xs leading-relaxed text-slate-200 sm:text-sm">
          {result.userInput}
        </blockquote>

        <h2 className="mt-6 font-display text-base font-semibold text-white">Plain-English Meaning</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">{result.plainMeaning}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
          <h3 className="font-display text-sm font-semibold text-white">
            What This Wording Generally Permits
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {result.generallyPermits.map((item, i) => (
              <li key={i} className="leading-relaxed">
                · {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
          <h3 className="font-display text-sm font-semibold text-white">
            Why Services Commonly Request It
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {result.commonReasons.map((item, i) => (
              <li key={i} className="leading-relaxed">
                · {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
          <h3 className="font-display text-sm font-semibold text-white">Possible Consequences</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {result.possibleConsequences.map((item, i) => (
              <li key={i} className="leading-relaxed">
                · {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
          <h3 className="font-display text-sm font-semibold text-white">
            Ambiguous or Missing Details
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-amber-200/90">
            {result.ambiguousOrMissingInfo.map((item, i) => (
              <li key={i} className="leading-relaxed">
                · {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
          <h3 className="font-display text-sm font-semibold text-white">
            What to Check Before Proceeding
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
            {result.whatToCheckBeforeProceeding.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
          <h3 className="font-display text-sm font-semibold text-white">Questions to Ask</h3>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
            {result.questionsToAsk.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
