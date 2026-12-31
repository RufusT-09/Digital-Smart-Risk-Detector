import React, { useRef, useState } from 'react';
import {
  FileUp,
  AlignLeft,
  ShieldQuestion,
  GitCompareArrows,
  X,
  AlertTriangle,
  ArrowRight,
  Loader2,
  FileText,
} from 'lucide-react';
import type {
  CompareSamplePair,
  PermissionPreset,
  SampleDocument,
} from '../types/gotcha';

export type WorkspaceTab = 'pdf' | 'text' | 'permissions' | 'compare';

interface AnalyzeWorkspaceProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  samples: SampleDocument[];
  comparePairs: CompareSamplePair[];
  permissionPresets: PermissionPreset[];
  isLoading: boolean;
  loadingStage: string;
  error: string | null;
  onClearError: () => void;
  onAnalyzePdf: (file: File, title: string) => void;
  onAnalyzeText: (text: string, title: string) => void;
  onAnalyzePermissions: (text: string, decisionType: string, title: string) => void;
  onCompare: (payload: {
    titleA: string;
    textA: string;
    fileA: File | null;
    titleB: string;
    textB: string;
    fileB: File | null;
  }) => void;
}

const MAX_MB = 10;

export const AnalyzeWorkspace: React.FC<AnalyzeWorkspaceProps> = ({
  activeTab,
  onTabChange,
  samples,
  comparePairs,
  permissionPresets,
  isLoading,
  loadingStage,
  error,
  onClearError,
  onAnalyzePdf,
  onAnalyzeText,
  onAnalyzePermissions,
  onCompare,
}) => {
  // PDF tab state
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfTitle, setPdfTitle] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Text tab state
  const [textTitle, setTextTitle] = useState('');
  const [pastedText, setPastedText] = useState('');

  // Permissions tab state
  const [permTitle, setPermTitle] = useState('');
  const [decisionType, setDecisionType] = useState('App Permission');
  const [permText, setPermText] = useState('');

  // Compare tab state
  const [titleA, setTitleA] = useState('');
  const [textA, setTextA] = useState('');
  const [fileA, setFileA] = useState<File | null>(null);
  const [titleB, setTitleB] = useState('');
  const [textB, setTextB] = useState('');
  const [fileB, setFileB] = useState<File | null>(null);

  const displayedError = localError || error;

  const validatePdf = (file: File): string | null => {
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      return 'Please select a valid PDF document (.pdf).';
    }
    if (file.size === 0) {
      return 'The selected PDF file is empty.';
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      return `The file exceeds the ${MAX_MB} MB upload limit. Please use a smaller file or paste the text directly.`;
    }
    return null;
  };

  const handleSelectedFile = (file: File | undefined | null) => {
    setLocalError(null);
    onClearError();
    if (!file) return;
    const issue = validatePdf(file);
    if (issue) {
      setLocalError(issue);
      return;
    }
    setPdfFile(file);
    if (!pdfTitle) {
      setPdfTitle(file.name.replace(/\.pdf$/i, ''));
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const dropped = e.dataTransfer.files?.[0];
    handleSelectedFile(dropped);
  };

  const handleSubmitPdf = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!pdfFile) {
      setLocalError('Please choose or drop a PDF document before starting analysis.');
      return;
    }
    onAnalyzePdf(pdfFile, pdfTitle.trim() || pdfFile.name.replace(/\.pdf$/i, ''));
  };

  const handleSubmitText = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (pastedText.trim().length < 30) {
      setLocalError('Please paste at least 30 characters of terms, policy, or contract wording.');
      return;
    }
    onAnalyzeText(pastedText.trim(), textTitle.trim() || 'Pasted Agreement Text');
  };

  const handleSubmitPermissions = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (permText.trim().length < 10) {
      setLocalError('Please enter the permission prompt, offer text, or policy snippet.');
      return;
    }
    onAnalyzePermissions(permText.trim(), decisionType, permTitle.trim() || decisionType);
  };

  const handleSubmitCompare = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    const hasA = Boolean(fileA) || textA.trim().length >= 25;
    const hasB = Boolean(fileB) || textB.trim().length >= 25;
    if (!hasA || !hasB) {
      setLocalError(
        'Please supply either a PDF or at least 25 characters of text for both Agreement A and Agreement B.'
      );
      return;
    }
    onCompare({
      titleA: titleA.trim() || (fileA ? fileA.name.replace(/\.pdf$/i, '') : 'Agreement A'),
      textA: textA.trim(),
      fileA,
      titleB: titleB.trim() || (fileB ? fileB.name.replace(/\.pdf$/i, '') : 'Agreement B'),
      textB: textB.trim(),
      fileB,
    });
  };

  const wordCount = pastedText.trim() ? pastedText.trim().split(/\s+/).length : 0;

  const tabs: Array<{ id: WorkspaceTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'pdf', label: 'A. Upload PDF', icon: FileUp },
    { id: 'text', label: 'B. Paste Text', icon: AlignLeft },
    { id: 'permissions', label: 'C. Check Permissions', icon: ShieldQuestion },
    { id: 'compare', label: 'D. Compare Offers', icon: GitCompareArrows },
  ];

  return (
    <div className="animate-gotcha-enter mx-auto max-w-5xl px-6 py-12 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Analyse a Digital Agreement
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
          Choose how you want to inspect an agreement, privacy policy, subscription offer, or app
          permission prompt. Every finding stays grounded in the exact wording you provide.
        </p>
      </div>

      {/* Privacy reminder */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-200/90">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <p>
          Please avoid uploading highly sensitive personal information (such as ID numbers, bank
          account credentials, or medical records). Files are processed strictly in memory and are
          not stored permanently.
        </p>
      </div>

      {/* Segmented 4-mode switcher */}
      <div
        role="tablist"
        aria-label="Analysis modes"
        className="mb-7 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-800/80 bg-[#0A0F1F] p-1.5 md:grid-cols-4"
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
              disabled={isLoading}
              onClick={() => {
                setLocalError(null);
                onClearError();
                onTabChange(tab.id);
              }}
              className={`flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? 'bg-gradient-to-r from-violet-600/90 to-indigo-600/90 text-white'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Error banner */}
      {displayedError && (
        <div
          role="alert"
          className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
        >
          <span>{displayedError}</span>
          <button
            type="button"
            onClick={() => {
              setLocalError(null);
              onClearError();
            }}
            className="cursor-pointer rounded p-0.5 text-rose-300 hover:bg-rose-500/20"
            aria-label="Dismiss error"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Main form surface */}
      <div className="rounded-2xl border border-slate-800/80 bg-[#10172A] p-6 sm:p-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Loader2 className="h-9 w-9 animate-spin text-violet-400" />
            <h2 className="mt-5 font-display text-lg font-semibold text-white">
              {loadingStage || 'Analysing document…'}
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
              Extracting clauses, running financial and privacy detectors, and matching quotes
              against your supplied text.
            </p>
          </div>
        ) : (
          <>
            {/* MODE A: PDF UPLOAD */}
            {activeTab === 'pdf' && (
              <form onSubmit={handleSubmitPdf} className="space-y-6">
                <div>
                  <label htmlFor="pdf-title" className="block text-sm font-medium text-slate-200">
                    Document name <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="pdf-title"
                    type="text"
                    value={pdfTitle}
                    onChange={(e) => setPdfTitle(e.target.value)}
                    placeholder="e.g., Apartment Lease Agreement 2026"
                    className="mt-2 w-full rounded-lg border border-slate-700/80 bg-[#070B16] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-14 text-center transition-colors ${
                    dragActive
                      ? 'border-violet-400 bg-violet-500/10'
                      : 'border-slate-700 bg-[#070B16]/70 hover:border-violet-500/60'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    className="hidden"
                    onChange={(e) => handleSelectedFile(e.target.files?.[0])}
                  />
                  {pdfFile ? (
                    <div className="space-y-2">
                      <FileText className="mx-auto h-10 w-10 text-violet-400" />
                      <p className="text-sm font-semibold text-white">{pdfFile.name}</p>
                      <p className="font-mono text-xs text-slate-400 tabular-nums">
                        {(pdfFile.size / 1024).toFixed(1)} KB · Ready for extraction
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPdfFile(null);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs text-slate-400 hover:text-rose-300"
                      >
                        <X className="h-3.5 w-3.5" /> Remove file
                      </button>
                    </div>
                  ) : (
                    <>
                      <FileUp className="h-9 w-9 text-violet-400" />
                      <p className="mt-4 text-sm font-medium text-white">
                        Drop your PDF agreement here, or click to browse
                      </p>
                      <p className="mt-1.5 text-xs text-slate-400">
                        Multi-page PDFs supported · Max {MAX_MB} MB · Embedded text PDFs only
                      </p>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
                  <button
                    type="button"
                    onClick={() => onTabChange('text')}
                    className="cursor-pointer text-xs font-medium text-slate-400 hover:text-violet-300"
                  >
                    No PDF handy? Paste text or load a fictional sample →
                  </button>
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500"
                  >
                    <span>Analyse PDF</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}

            {/* MODE B: PASTE TEXT */}
            {activeTab === 'text' && (
              <form onSubmit={handleSubmitText} className="space-y-6">
                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-400">
                      Load a fictional sample agreement:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {samples.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setTextTitle(s.title);
                            setPastedText(s.text);
                            setLocalError(null);
                          }}
                          className="cursor-pointer whitespace-nowrap rounded-md border border-slate-700/80 bg-[#070B16] px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-violet-500/60 hover:text-white"
                        >
                          {s.title.split('—')[0].trim()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="text-title" className="block text-sm font-medium text-slate-200">
                    Document title <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="text-title"
                    type="text"
                    value={textTitle}
                    onChange={(e) => setTextTitle(e.target.value)}
                    placeholder="e.g., CloudStream Pro Terms & Conditions"
                    className="mt-2 w-full rounded-lg border border-slate-700/80 bg-[#070B16] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="paste-area" className="block text-sm font-medium text-slate-200">
                      Terms, privacy policy, or contract text
                    </label>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {wordCount.toLocaleString()} words · {pastedText.length.toLocaleString()} chars
                    </span>
                  </div>
                  <textarea
                    id="paste-area"
                    rows={11}
                    value={pastedText}
                    onChange={(e) => setPastedText(e.target.value)}
                    placeholder="Paste the Terms and Conditions, Privacy Policy, subscription wording, or rental clauses you want explained..."
                    className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#070B16] px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setTextTitle('');
                      setPastedText('');
                    }}
                    className="cursor-pointer text-xs font-medium text-slate-400 hover:text-slate-200"
                  >
                    Clear text
                  </button>
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500"
                  >
                    <span>Analyse Text</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}

            {/* MODE C: CHECK PERMISSIONS & DIGITAL DECISIONS */}
            {activeTab === 'permissions' && (
              <form onSubmit={handleSubmitPermissions} className="space-y-6">
                <div>
                  <span className="mb-2 block text-xs font-medium text-slate-400">
                    Try an everyday example:
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {permissionPresets.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setPermTitle(preset.title);
                          setDecisionType(preset.decisionType);
                          setPermText(preset.text);
                          setLocalError(null);
                        }}
                        className="cursor-pointer rounded-lg border border-slate-700/70 bg-[#070B16] p-3 text-left transition-colors hover:border-violet-500/60"
                      >
                        <p className="text-xs font-semibold text-white">{preset.title}</p>
                        <p className="mt-1 text-xs text-slate-400">{preset.decisionType}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="decision-type" className="block text-sm font-medium text-slate-200">
                      Decision type
                    </label>
                    <select
                      id="decision-type"
                      value={decisionType}
                      onChange={(e) => setDecisionType(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-slate-700/80 bg-[#070B16] px-4 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                    >
                      <option>App Permission</option>
                      <option>Free-Trial Offer</option>
                      <option>Subscription Condition</option>
                      <option>Online Shopping Policy</option>
                      <option>Privacy Notice</option>
                      <option>Digital Service Agreement</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="perm-title" className="block text-sm font-medium text-slate-200">
                      Label <span className="font-normal text-slate-500">(optional)</span>
                    </label>
                    <input
                      id="perm-title"
                      type="text"
                      value={permTitle}
                      onChange={(e) => setPermTitle(e.target.value)}
                      placeholder="e.g., Store Rewards Location Prompt"
                      className="mt-2 w-full rounded-lg border border-slate-700/80 bg-[#070B16] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="perm-text" className="block text-sm font-medium text-slate-200">
                    Permission prompt, offer popup, or policy wording
                  </label>
                  <textarea
                    id="perm-text"
                    rows={6}
                    value={permText}
                    onChange={(e) => setPermText(e.target.value)}
                    placeholder="Paste the exact permission dialog, free-trial notice, or checkout condition you want explained..."
                    className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#070B16] px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                  />
                  <p className="mt-2 text-xs text-slate-400">
                    GOTCHA explains only the supplied wording — it does not inspect actual device
                    settings or live app behavior.
                  </p>
                </div>

                <div className="flex justify-end border-t border-slate-800/80 pt-5">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500"
                  >
                    <span>Explain This Decision</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}

            {/* MODE D: COMPARE TWO OFFERS */}
            {activeTab === 'compare' && (
              <form onSubmit={handleSubmitCompare} className="space-y-6">
                {comparePairs.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#070B16] px-4 py-3">
                    <span className="text-xs text-slate-300">
                      Load a fictional pair to preview side-by-side comparison:
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const pair = comparePairs[0];
                        setTitleA(pair.titleA);
                        setTextA(pair.textA);
                        setFileA(null);
                        setTitleB(pair.titleB);
                        setTextB(pair.textB);
                        setFileB(null);
                        setLocalError(null);
                      }}
                      className="cursor-pointer whitespace-nowrap rounded-md border border-violet-500/40 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-200 hover:bg-violet-500/20"
                    >
                      {comparePairs[0].label}
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Agreement A */}
                  <div className="space-y-4">
                    <h3 className="font-display text-sm font-semibold text-white">Agreement A</h3>
                    <input
                      type="text"
                      value={titleA}
                      onChange={(e) => setTitleA(e.target.value)}
                      placeholder="Name of first offer or contract"
                      className="w-full rounded-lg border border-slate-700/80 bg-[#070B16] px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                    />
                    <label className="flex cursor-pointer items-center justify-between rounded-lg border border-dashed border-slate-700 bg-[#070B16]/60 px-3.5 py-2.5 text-xs text-slate-300 hover:border-violet-500/60">
                      <span className="truncate">
                        {fileA ? `PDF: ${fileA.name}` : 'Optional: upload PDF for Agreement A'}
                      </span>
                      <input
                        type="file"
                        accept="application/pdf,.pdf"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const err = validatePdf(f);
                          if (err) {
                            setLocalError(err);
                            return;
                          }
                          setFileA(f);
                          if (!titleA) setTitleA(f.name.replace(/\.pdf$/i, ''));
                        }}
                      />
                      {fileA ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setFileA(null);
                          }}
                          className="ml-2 text-slate-400 hover:text-rose-300"
                        >
                          Remove
                        </button>
                      ) : (
                        <FileUp className="ml-2 h-4 w-4 shrink-0 text-violet-400" />
                      )}
                    </label>
                    <textarea
                      rows={8}
                      value={textA}
                      onChange={(e) => setTextA(e.target.value)}
                      disabled={Boolean(fileA)}
                      placeholder={
                        fileA
                          ? 'PDF selected — text will be extracted from the uploaded file.'
                          : 'Or paste Agreement A text here...'
                      }
                      className="w-full rounded-xl border border-slate-700/80 bg-[#070B16] px-3.5 py-3 text-sm leading-relaxed text-slate-100 placeholder-slate-500 focus:border-violet-500 focus:outline-none disabled:opacity-50"
                    />
                  </div>

                  {/* Agreement B */}
                  <div className="space-y-4">
                    <h3 className="font-display text-sm font-semibold text-white">Agreement B</h3>
                    <input
                      type="text"
                      value={titleB}
                      onChange={(e) => setTitleB(e.target.value)}
                      placeholder="Name of second offer or contract"
                      className="w-full rounded-lg border border-slate-700/80 bg-[#070B16] px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                    />
                    <label className="flex cursor-pointer items-center justify-between rounded-lg border border-dashed border-slate-700 bg-[#070B16]/60 px-3.5 py-2.5 text-xs text-slate-300 hover:border-violet-500/60">
                      <span className="truncate">
                        {fileB ? `PDF: ${fileB.name}` : 'Optional: upload PDF for Agreement B'}
                      </span>
                      <input
                        type="file"
                        accept="application/pdf,.pdf"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const err = validatePdf(f);
                          if (err) {
                            setLocalError(err);
                            return;
                          }
                          setFileB(f);
                          if (!titleB) setTitleB(f.name.replace(/\.pdf$/i, ''));
                        }}
                      />
                      {fileB ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setFileB(null);
                          }}
                          className="ml-2 text-slate-400 hover:text-rose-300"
                        >
                          Remove
                        </button>
                      ) : (
                        <FileUp className="ml-2 h-4 w-4 shrink-0 text-violet-400" />
                      )}
                    </label>
                    <textarea
                      rows={8}
                      value={textB}
                      onChange={(e) => setTextB(e.target.value)}
                      disabled={Boolean(fileB)}
                      placeholder={
                        fileB
                          ? 'PDF selected — text will be extracted from the uploaded file.'
                          : 'Or paste Agreement B text here...'
                      }
                      className="w-full rounded-xl border border-slate-700/80 bg-[#070B16] px-3.5 py-3 text-sm leading-relaxed text-slate-100 placeholder-slate-500 focus:border-violet-500 focus:outline-none disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="flex justify-end border-t border-slate-800/80 pt-5">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500"
                  >
                    <span>Compare Side-by-Side</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
