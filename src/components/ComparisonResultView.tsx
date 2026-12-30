import React from 'react';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import type { ComparisonResult } from '../types/gotcha';

interface ComparisonResultViewProps {
  result: ComparisonResult;
  onBack: () => void;
}

const STATUS_STYLE = {
  difference: { label: 'Difference found', color: 'text-amber-300' },
  similar: { label: 'Similar wording', color: 'text-emerald-300' },
  incomplete: { label: 'Incomplete info', color: 'text-slate-400' },
};

export const ComparisonResultView: React.FC<ComparisonResultViewProps> = ({ result, onBack }) => {
  return (
    <div className="animate-gotcha-enter mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Workspace</span>
      </button>

      <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Side-by-Side Comparison
      </h1>
      <p className="mt-2 text-sm text-slate-300">
        {result.titleA} <span className="mx-2 text-slate-600">vs.</span> {result.titleB}
      </p>

      <div className="mt-5 rounded-xl border border-slate-800/80 bg-[#10172A] p-5 text-sm leading-relaxed text-slate-200">
        <p>{result.overallObservation}</p>
        <div className="mt-3 flex items-start gap-2.5 text-xs text-amber-200/90">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>{result.completenessNote}</p>
        </div>
      </div>

      {/* Quick deterministic metrics comparison */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800/80 bg-[#10172A] p-5">
          <h2 className="font-display text-sm font-semibold text-white">{result.titleA}</h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-slate-300 tabular-nums">
            <span>Est. Monthly: {result.costReportA.estimates.estimatedMonthlyText}</span>
            <span>Est. Yearly: {result.costReportA.estimates.estimatedYearlyText}</span>
            <span>Data categories: {result.privacyReportA.mentionedCount}/8</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-800/80 bg-[#10172A] p-5">
          <h2 className="font-display text-sm font-semibold text-white">{result.titleB}</h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-slate-300 tabular-nums">
            <span>Est. Monthly: {result.costReportB.estimates.estimatedMonthlyText}</span>
            <span>Est. Yearly: {result.costReportB.estimates.estimatedYearlyText}</span>
            <span>Data categories: {result.privacyReportB.mentionedCount}/8</span>
          </div>
        </div>
      </div>

      {/* Side-by-side matrix */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800/80 bg-[#10172A]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800/80 bg-[#0A0F1F] text-slate-300">
              <tr>
                <th className="w-44 px-5 py-4 font-semibold">Dimension</th>
                <th className="px-5 py-4 font-semibold text-white">{result.titleA}</th>
                <th className="px-5 py-4 font-semibold text-white">{result.titleB}</th>
                <th className="w-60 px-5 py-4 font-semibold">Key Difference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {result.dimensions.map((dim, idx) => {
                const st = STATUS_STYLE[dim.status] || STATUS_STYLE.incomplete;
                return (
                  <tr key={idx} className="align-top hover:bg-slate-800/20">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-white">{dim.dimension}</p>
                      <p className={`mt-1 text-[11px] font-medium ${st.color}`}>{st.label}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-200">
                      <p className="leading-relaxed">{dim.agreementA}</p>
                      {dim.agreementAClause && (
                        <p className="mt-2 rounded bg-[#070B16] p-2 font-mono text-[11px] leading-relaxed text-slate-400">
                          &ldquo;{dim.agreementAClause}&rdquo;
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-slate-200">
                      <p className="leading-relaxed">{dim.agreementB}</p>
                      {dim.agreementBClause && (
                        <p className="mt-2 rounded bg-[#070B16] p-2 font-mono text-[11px] leading-relaxed text-slate-400">
                          &ldquo;{dim.agreementBClause}&rdquo;
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-slate-300">
                      {dim.differenceNote}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
          <h3 className="font-display text-sm font-semibold text-white">Key Trade-Offs</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {result.keyTradeoffs.map((t, i) => (
              <li key={i} className="leading-relaxed">
                · {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
          <h3 className="font-display text-sm font-semibold text-white">
            Questions Before Choosing
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {result.questionsBeforeChoosing.map((q, i) => (
              <li key={i} className="leading-relaxed">
                · {q}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 text-xs text-slate-400">{result.disclaimer}</p>
    </div>
  );
};
