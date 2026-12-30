import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Search,
  Send,
  Loader2,
  Copy,
  Check,
  MessageSquareText,
  CircleDollarSign,
  Database,
  FileSearch,
  ListChecks,
  Scale,
  BookOpen,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import type { AnalysisResult, AskAnswerResponse } from '../types/gotcha';

interface ResultsDashboardProps {
  result: AnalysisResult;
  onNewAnalysis: () => void;
}

type ResultTab =
  | 'overview'
  | 'evidence'
  | 'costs'
  | 'privacy'
  | 'consequences'
  | 'questions'
  | 'ask';

const ATTENTION_META = {
  high: { label: 'High attention', className: 'text-rose-300' },
  medium: { label: 'Check carefully', className: 'text-amber-300' },
  info: { label: 'Good to know', className: 'text-slate-300' },
};

const PRIVACY_META = {
  mentioned: {
    label: 'Mentioned in supplied policy',
    textColor: 'text-rose-300',
    borderColor: 'border-rose-500/30',
    barColor: '#fb7185',
  },
  ambiguous: {
    label: 'Ambiguous or unclear',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    barColor: '#fbbf24',
  },
  not_found: {
    label: 'Not found in supplied text',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/25',
    barColor: '#34d399',
  },
};

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, onNewAnalysis }) => {
  const [activeTab, setActiveTab] = useState<ResultTab>('overview');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [checkedQuestions, setCheckedQuestions] = useState<Set<string>>(new Set());
  const [copiedQuestions, setCopiedQuestions] = useState(false);

  // Ask GOTCHA state
  const [askInput, setAskInput] = useState('');
  const [askLoading, setAskLoading] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);
  const [qaHistory, setQaHistory] = useState<AskAnswerResponse[]>([]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(result.evidenceHighlights.map((h) => h.category)));
    return ['All', ...unique];
  }, [result.evidenceHighlights]);

  const filteredHighlights = useMemo(() => {
    return result.evidenceHighlights.filter((h) => {
      const catOk = categoryFilter === 'All' || h.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      const qOk =
        !q ||
        h.title.toLowerCase().includes(q) ||
        h.originalClause.toLowerCase().includes(q) ||
        h.explanation.toLowerCase().includes(q) ||
        h.whyItMatters.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [result.evidenceHighlights, categoryFilter, searchQuery]);

  const verifiedQuoteCount = result.evidenceHighlights.filter((h) => h.verifiedInDocument).length;

  const costChartData = useMemo(() => {
    return result.costReport.detectedItems
      .filter((item) => item.numericAmount !== null && item.numericAmount > 0)
      .slice(0, 6)
      .map((item) => ({
        name:
          item.label.length > 26 ? `${item.label.slice(0, 24)}…` : item.label,
        amount: item.numericAmount as number,
        amountText: item.amountText,
      }));
  }, [result.costReport.detectedItems]);

  const privacyChartData = [
    {
      label: 'Mentioned',
      count: result.privacyReport.mentionedCount,
      color: '#fb7185',
    },
    {
      label: 'Ambiguous',
      count: result.privacyReport.ambiguousCount,
      color: '#fbbf24',
    },
    {
      label: 'Not found',
      count: result.privacyReport.notFoundCount,
      color: '#34d399',
    },
  ];

  const handleExportJson = () => {
    const exportPayload = { ...result, fullText: undefined };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gotcha-report-${result.documentTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleAsk = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || askLoading) return;
    setAskLoading(true);
    setAskError(null);
    setAskInput('');
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          documentText: result.fullText,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not answer your question.');
      }
      setQaHistory((prev) => [data as AskAnswerResponse, ...prev]);
    } catch (err) {
      setAskError(err instanceof Error ? err.message : 'Unable to reach Ask GOTCHA right now.');
    } finally {
      setAskLoading(false);
    }
  };

  const handleCopyAllQuestions = async () => {
    const text = result.questionsToAsk
      .map((q, i) => `${i + 1}. ${q.question}\n   Why ask: ${q.whyAsk}`)
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedQuestions(true);
      setTimeout(() => setCopiedQuestions(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const toggleQuestion = (id: string) => {
    setCheckedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const tabs: Array<{ id: ResultTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'evidence', label: `Evidence (${result.evidenceHighlights.length})`, icon: FileSearch },
    { id: 'costs', label: `Costs (${result.costReport.detectedItems.length})`, icon: CircleDollarSign },
    { id: 'privacy', label: 'Data Map', icon: Database },
    { id: 'consequences', label: 'If I Agree', icon: Scale },
    { id: 'questions', label: `Questions (${result.questionsToAsk.length})`, icon: ListChecks },
    { id: 'ask', label: 'Ask GOTCHA', icon: MessageSquareText },
  ];

  const defaultStarterQuestions =
    result.suggestedQuestions.length > 0
      ? result.suggestedQuestions
      : [
          'Can this subscription renew automatically?',
          'Does this agreement mention additional charges?',
          'What happens if I cancel?',
          'Does the policy mention sharing my information?',
          'Are refunds guaranteed?',
        ];

  return (
    <div className="animate-gotcha-enter mx-auto max-w-7xl px-6 py-10 lg:px-8">
      {/* Header Bar */}
      <div className="flex flex-col gap-5 border-b border-slate-800/80 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <button
            type="button"
            onClick={onNewAnalysis}
            className="no-print mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Workspace</span>
          </button>
          <h1 className="truncate font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {result.documentTitle}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
            <span>{result.sourceType === 'pdf' ? 'PDF document' : 'Pasted text'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {result.pageCount} {result.sourceType === 'pdf' ? 'page(s)' : 'section(s)'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{result.wordCount.toLocaleString()} words</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {verifiedQuoteCount}/{result.evidenceHighlights.length} highlighted clauses matched
              verbatim
            </span>
          </div>
        </div>

        <div className="no-print flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700/80 bg-[#10172A] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700/80 bg-[#10172A] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Disclaimer & truncation notice */}
      <div className="mt-5 space-y-2 text-xs text-slate-400">
        <p>{result.disclaimer}</p>
        {result.documentTextTruncated && (
          <p className="text-amber-300">
            Note: This document was lengthy and truncated during AI analysis. Deterministic cost and
            privacy scanning still checked the extracted pages; inspect later sections directly.
          </p>
        )}
      </div>

      {/* Factual snapshot strip */}
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-slate-800/80 bg-[#10172A] p-4">
          <p className="text-xs text-slate-400">Highlighted Clauses</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-white tabular-nums">
            {result.evidenceHighlights.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800/80 bg-[#10172A] p-4">
          <p className="text-xs text-slate-400">Cost Terms Found</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-white tabular-nums">
            {result.costReport.detectedItems.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800/80 bg-[#10172A] p-4">
          <p className="text-xs text-slate-400">Data Categories Mentioned</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-white tabular-nums">
            {result.privacyReport.mentionedCount}/8
          </p>
        </div>
        <div className="rounded-xl border border-slate-800/80 bg-[#10172A] p-4">
          <p className="text-xs text-slate-400">Questions to Check</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-white tabular-nums">
            {result.questionsToAsk.length}
          </p>
        </div>
      </div>

      {/* Tab navigation */}
      <div
        role="tablist"
        aria-label="Report sections"
        className="no-print mt-8 flex items-center gap-1 overflow-x-auto border-b border-slate-800/80 pb-px"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                active
                  ? 'border-violet-400 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}
      <div className="mt-8">
        {/* 1. OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <section className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-white">Overall Summary</h2>
              <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {result.overallSummary}
              </p>

              {result.importantConditions.length > 0 && (
                <div className="mt-7 border-t border-slate-800/80 pt-6">
                  <h3 className="text-sm font-semibold text-white">Important Conditions Found</h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {result.importantConditions.map((cond, idx) => (
                      <div key={idx} className="rounded-xl bg-[#0A0F1F] p-4">
                        <div className="flex items-baseline justify-between gap-3">
                          <h4 className="text-sm font-medium text-white">{cond.title}</h4>
                          <span className="shrink-0 font-mono text-[11px] text-slate-400">
                            {cond.sourceRef}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {cond.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-white">
                Structured 10-Point Summary
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Key exceptions and conditions are retained. Absent topics are marked explicitly.
              </p>
              <div className="mt-4 divide-y divide-slate-800/80 overflow-hidden rounded-2xl border border-slate-800/80 bg-[#10172A]">
                {result.structuredSummary.map((sec, i) => (
                  <div key={sec.id || i} className="grid grid-cols-1 gap-2 p-5 md:grid-cols-12 md:gap-6">
                    <div className="md:col-span-4">
                      <h3 className="text-sm font-semibold text-white">
                        {i + 1}. {sec.label}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {sec.foundInText ? sec.sourceRef : 'Not found in supplied text'}
                      </p>
                    </div>
                    <div className="md:col-span-8">
                      <p
                        className={`text-sm leading-relaxed ${
                          sec.foundInText ? 'text-slate-200' : 'text-slate-500 italic'
                        }`}
                      >
                        {sec.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* 2. EVIDENCE HIGHLIGHTS */}
        {activeTab === 'evidence' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      categoryFilter === cat
                        ? 'bg-violet-600 text-white'
                        : 'border border-slate-800 bg-[#10172A] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter clauses..."
                  className="w-full rounded-lg border border-slate-800 bg-[#10172A] py-2 pr-3 pl-9 text-xs text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            {filteredHighlights.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-[#10172A] p-12 text-center text-sm text-slate-400">
                No highlighted clauses match your current filter.
              </div>
            ) : (
              <div className="space-y-5">
                {filteredHighlights.map((hl) => {
                  const att = ATTENTION_META[hl.attentionLevel] || ATTENTION_META.info;
                  return (
                    <article
                      key={hl.id}
                      className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                          <span className={att.className}>{att.label}</span>
                          <span aria-hidden="true">·</span>
                          <span>{hl.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{hl.sourcePageOrSection}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs">
                          {hl.verifiedInDocument ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-300">Matched in text</span>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
                              <span className="text-amber-300">Check original wording</span>
                            </>
                          )}
                        </div>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold text-white">
                        {hl.title}
                      </h3>

                      {/* 1. Original Clause */}
                      <div className="mt-4 rounded-xl bg-[#070B16] p-4">
                        <p className="text-xs font-medium text-violet-300">Original Clause</p>
                        <blockquote className="mt-1.5 font-mono text-xs leading-relaxed text-slate-200 sm:text-sm">
                          &ldquo;{hl.originalClause}&rdquo;
                        </blockquote>
                      </div>

                      {/* 2. Simple Explanation & 3. Why It Matters */}
                      <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                          <p className="text-xs font-medium text-slate-400">Simple Explanation</p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-200">
                            {hl.explanation}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-400">Why It Matters</p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-200">
                            {hl.whyItMatters}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-col gap-2 border-t border-slate-800/80 pt-3.5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                        <span>
                          <span className="font-medium text-slate-300">What to check:</span>{' '}
                          {hl.whatToCheck}
                        </span>
                        <span className="shrink-0 italic text-slate-400">
                          {hl.confidenceOrUncertainty}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 3. HIDDEN COST DETECTOR */}
        {activeTab === 'costs' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { label: 'Initial Payment', value: result.costReport.estimates.initialPaymentText },
                { label: 'Estimated Monthly', value: result.costReport.estimates.estimatedMonthlyText },
                { label: 'Estimated Yearly', value: result.costReport.estimates.estimatedYearlyText },
                { label: 'Additional Charges', value: result.costReport.estimates.additionalChargesText },
                { label: 'Est. 12-Month Total', value: result.costReport.estimates.totalEstimated12MonthText },
              ].map((m) => (
                <div key={m.label} className="rounded-xl border border-slate-800/80 bg-[#10172A] p-4">
                  <p className="text-xs text-slate-400">{m.label}</p>
                  <p className="mt-2 font-mono text-base font-semibold text-white tabular-nums">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300">
              <span>
                Free trial:{' '}
                <strong className={result.costReport.hasFreeTrial ? 'text-amber-300' : 'text-slate-400'}>
                  {result.costReport.hasFreeTrial ? 'Mentioned' : 'Not found'}
                </strong>
              </span>
              <span>
                Automatic renewal:{' '}
                <strong className={result.costReport.hasAutoRenewal ? 'text-rose-300' : 'text-slate-400'}>
                  {result.costReport.hasAutoRenewal ? 'Mentioned' : 'Not found'}
                </strong>
              </span>
              <span>
                Cancellation fee:{' '}
                <strong className={result.costReport.hasCancellationFee ? 'text-rose-300' : 'text-slate-400'}>
                  {result.costReport.hasCancellationFee ? 'Mentioned' : 'Not found'}
                </strong>
              </span>
              <span>
                Late fee:{' '}
                <strong className={result.costReport.hasLateFee ? 'text-amber-300' : 'text-slate-400'}>
                  {result.costReport.hasLateFee ? 'Mentioned' : 'Not found'}
                </strong>
              </span>
              <span>
                Processing fee:{' '}
                <strong className={result.costReport.hasProcessingFee ? 'text-amber-300' : 'text-slate-400'}>
                  {result.costReport.hasProcessingFee ? 'Mentioned' : 'Not found'}
                </strong>
              </span>
            </div>

            <p className="text-xs leading-relaxed text-slate-400">
              {result.costReport.estimates.calculationBasis}
            </p>

            {costChartData.length > 0 && (
              <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
                <h3 className="font-display text-sm font-semibold text-white">
                  Quantified Charges Mentioned in Document
                </h3>
                <div className="mt-4 h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={costChartData} layout="vertical" margin={{ left: 16, right: 24 }}>
                      <XAxis type="number" stroke="#64748b" fontSize={11} tickLine={false} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={160}
                        stroke="#cbd5e1"
                        fontSize={11}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0A0F1F',
                          border: '1px solid rgba(148,163,184,0.2)',
                          borderRadius: '8px',
                          fontSize: '12px',
                          color: '#f1f5f9',
                        }}
                      />
                      <Bar dataKey="amount" fill="#8b5cf6" radius={[0, 6, 6, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#10172A]">
              <div className="border-b border-slate-800/80 px-6 py-4">
                <h3 className="font-display text-base font-semibold text-white">
                  Detected Financial Terms &amp; Source Evidence
                </h3>
              </div>
              {result.costReport.detectedItems.length === 0 ? (
                <p className="p-6 text-sm text-slate-400">
                  No specific pricing, trial, renewal, or fee terms were detected in the supplied
                  text.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-800/80 bg-[#0A0F1F] text-slate-400">
                      <tr>
                        <th className="px-5 py-3 font-medium">Type</th>
                        <th className="px-5 py-3 font-medium">Amount</th>
                        <th className="px-5 py-3 font-medium">Cycle</th>
                        <th className="px-5 py-3 font-medium">Original Evidence</th>
                        <th className="px-5 py-3 font-medium">Source</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {result.costReport.detectedItems.map((item) => (
                        <tr key={item.id} className="align-top hover:bg-slate-800/20">
                          <td className="px-5 py-4 font-medium text-white">{item.label}</td>
                          <td className="whitespace-nowrap px-5 py-4 font-mono text-violet-300 tabular-nums">
                            {item.amountText}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-slate-300">
                            {item.billingCycle}
                          </td>
                          <td className="max-w-md px-5 py-4 leading-relaxed text-slate-300">
                            &ldquo;{item.originalEvidence}&rdquo;
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 font-mono text-slate-400">
                            {item.sourceRef}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. PERSONAL DATA AWARENESS MAP */}
        {activeTab === 'privacy' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6 lg:col-span-5">
                <h3 className="font-display text-base font-semibold text-white">
                  Policy Coverage Breakdown
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Reflects only what is written in the supplied text, not verified live app behavior.
                </p>
                <div className="mt-4 h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={privacyChartData}>
                      <XAxis dataKey="label" stroke="#cbd5e1" fontSize={12} tickLine={false} />
                      <YAxis allowDecimals={false} stroke="#64748b" fontSize={11} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0A0F1F',
                          border: '1px solid rgba(148,163,184,0.2)',
                          borderRadius: '8px',
                          fontSize: '12px',
                          color: '#f1f5f9',
                        }}
                      />
                      <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                        {privacyChartData.map((entry) => (
                          <Cell key={entry.label} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6 lg:col-span-7">
                <h3 className="font-display text-base font-semibold text-white">
                  Stated Purposes &amp; Third-Party References
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Purposes Mentioned</p>
                    {result.privacyReport.identifiedPurposes.length === 0 ? (
                      <p className="mt-2 text-xs italic text-slate-500">
                        Not found in supplied text.
                      </p>
                    ) : (
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                        {result.privacyReport.identifiedPurposes.map((p) => (
                          <li key={p}>· {p}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Third-Party Categories</p>
                    {result.privacyReport.identifiedThirdParties.length === 0 ? (
                      <p className="mt-2 text-xs italic text-slate-500">
                        Not found in supplied text.
                      </p>
                    ) : (
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                        {result.privacyReport.identifiedThirdParties.map((tp) => (
                          <li key={tp}>· {tp}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {result.privacyReport.categories.map((cat) => {
                const meta = PRIVACY_META[cat.status];
                return (
                  <div
                    key={cat.id}
                    className={`rounded-2xl border bg-[#10172A] p-5 ${meta.borderColor}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-sm font-semibold text-white">
                        {cat.category}
                      </h4>
                      <span className={`shrink-0 text-xs font-medium ${meta.textColor}`}>
                        {meta.label}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{cat.summary}</p>
                    {cat.evidence.length > 0 && (
                      <div className="mt-3 space-y-2 rounded-lg bg-[#070B16] p-3">
                        {cat.evidence.slice(0, 2).map((ev, i) => (
                          <p key={i} className="font-mono text-[11px] leading-relaxed text-slate-300">
                            <span className="text-violet-300">[{ev.sourceRef}]</span> &ldquo;
                            {ev.clause}&rdquo;
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. WHAT HAPPENS IF I AGREE? */}
        {activeTab === 'consequences' && (
          <div className="space-y-5">
            <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
              These possible outcomes describe what <em className="text-white">may</em> or{' '}
              <em className="text-white">could</em> occur according to the supplied clauses—not
              guaranteed predictions or legal advice.
            </p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {result.possibleConsequences.map((c, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-mono">{c.sourceRef}</span>
                    {c.verifiedInDocument ? (
                      <span className="text-emerald-300">Clause matched</span>
                    ) : (
                      <span className="text-amber-300">Verify wording</span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {c.scenario}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{c.likelihoodNote}</p>
                  <div className="mt-4 rounded-lg bg-[#070B16] p-3.5">
                    <p className="font-mono text-xs leading-relaxed text-slate-300">
                      &ldquo;{c.originalClause}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. QUESTION GENERATOR */}
        {activeTab === 'questions' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Questions to Consider Before Agreeing
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Generated directly from the clauses found in this agreement. Check items off as
                  you review them.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyAllQuestions}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700/80 bg-[#10172A] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-violet-500/60"
              >
                {copiedQuestions ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy all</span>
                  </>
                )}
              </button>
            </div>

            <div className="divide-y divide-slate-800/80 rounded-2xl border border-slate-800/80 bg-[#10172A]">
              {result.questionsToAsk.map((q) => {
                const done = checkedQuestions.has(q.id);
                return (
                  <div key={q.id} className="flex items-start gap-4 p-5">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleQuestion(q.id)}
                      aria-label={q.question}
                      className="mt-1 h-4 w-4 cursor-pointer rounded accent-violet-500"
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-semibold ${
                          done ? 'text-slate-500 line-through' : 'text-white'
                        }`}
                      >
                        {q.question}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{q.whyAsk}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-2 text-[11px] text-slate-400">
                        <span>{q.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{q.sourceRef}</span>
                      </div>
                      {q.contextClause && (
                        <p className="mt-2 rounded-lg bg-[#070B16] p-2.5 font-mono text-[11px] leading-relaxed text-slate-400">
                          &ldquo;{q.contextClause}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 7. ASK GOTCHA */}
        {activeTab === 'ask' && (
          <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-white">Ask GOTCHA</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Ask any question about &ldquo;{result.documentTitle}&rdquo;. Answers cite the exact
              original sentence or state clearly when the supplied document does not contain the
              information.
            </p>

            {/* Starter suggestions */}
            <div className="mt-5 flex flex-wrap gap-2">
              {defaultStarterQuestions.map((sq) => (
                <button
                  key={sq}
                  type="button"
                  disabled={askLoading}
                  onClick={() => handleAsk(sq)}
                  className="cursor-pointer rounded-lg border border-slate-700/80 bg-[#070B16] px-3 py-1.5 text-left text-xs text-slate-300 transition-colors hover:border-violet-500/60 hover:text-white disabled:opacity-50"
                >
                  {sq}
                </button>
              ))}
            </div>

            {/* Question form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAsk(askInput);
              }}
              className="mt-5 flex gap-2.5"
            >
              <input
                type="text"
                value={askInput}
                onChange={(e) => setAskInput(e.target.value)}
                disabled={askLoading}
                placeholder="Ask about renewal, fees, refunds, data sharing, or cancellation..."
                className="flex-1 rounded-lg border border-slate-700/80 bg-[#070B16] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={askLoading || askInput.trim().length < 3}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50"
              >
                {askLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>Ask</span>
              </button>
            </form>

            {askError && (
              <p className="mt-3 text-xs text-rose-300" role="alert">
                {askError}
              </p>
            )}

            {/* Answer thread */}
            <div className="mt-7 space-y-4">
              {qaHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 py-10 text-center">
                  <HelpCircle className="h-7 w-7 text-slate-500" />
                  <p className="mt-2 text-xs text-slate-400">
                    Select a suggested question above or type your own to query the document.
                  </p>
                </div>
              ) : (
                qaHistory.map((qa, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-800 bg-[#0A0F1F] p-5">
                    <p className="text-xs font-medium text-violet-300">Question</p>
                    <p className="mt-1 text-sm font-semibold text-white">{qa.question}</p>

                    <p className="mt-4 text-xs font-medium text-slate-400">Answer</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-200">{qa.answer}</p>

                    {qa.supportingQuotes.length > 0 && (
                      <div className="mt-4 space-y-2 rounded-lg bg-[#070B16] p-3.5">
                        <p className="text-[11px] font-medium text-slate-400">Supporting Source</p>
                        {qa.supportingQuotes.map((sq, sIdx) => (
                          <p key={sIdx} className="font-mono text-xs leading-relaxed text-slate-300">
                            <span className="text-violet-300">[{sq.sourceRef}]</span> &ldquo;
                            {sq.quote}&rdquo;{' '}
                            <span className={sq.verifiedInDocument ? 'text-emerald-400' : 'text-amber-400'}>
                              ({sq.verifiedInDocument ? 'matched' : 'check original'})
                            </span>
                          </p>
                        ))}
                      </div>
                    )}

                    {qa.uncertaintyNote && (
                      <p className="mt-3 text-xs italic text-slate-400">{qa.uncertaintyNote}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
