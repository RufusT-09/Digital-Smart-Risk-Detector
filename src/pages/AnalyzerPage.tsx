import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Loader2, Search, Trash2 } from 'lucide-react';
import { AnalysisResultCard } from '../components/AnalysisResultCard';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { AnalysisResult, DemoMessage, LangCode } from '../types';

interface AnalyzerLocationState {
  presetText?: string;
  presetLang?: LangCode;
}

export function AnalyzerPage() {
  const { t, lang, user, showToast } = useApp();
  const location = useLocation();
  const presetConsumedRef = useRef(false);

  const [text, setText] = useState('');
  const [inputLang, setInputLang] = useState<LangCode | 'auto'>('auto');
  const [explainLang, setExplainLang] = useState<LangCode>(lang);
  const [examples, setExamples] = useState<DemoMessage[]>([]);
  const [exampleTab, setExampleTab] = useState<'scam' | 'legitimate'>('scam');
  const [langFilter, setLangFilter] = useState<'all' | LangCode>('all');
  const [selectedExampleId, setSelectedExampleId] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    setExplainLang(lang);
  }, [lang]);

  useEffect(() => {
    api
      .getDemoMessages()
      .then((res) => setExamples(res.messages))
      .catch(() => {});
  }, []);

  const runAnalysisText = async (
    rawText: string,
    overrideLang?: LangCode | 'auto',
    targetExplainLang?: LangCode
  ) => {
    const cleaned = rawText.trim();
    if (cleaned.length < 5) {
      setError('Please enter at least 5 characters to analyze.');
      return;
    }
    const langChoice = overrideLang ?? inputLang;
    const explainChoice = targetExplainLang ?? explainLang;
    setError('');
    setSaved(false);
    setAnalyzing(true);
    try {
      const res = await api.analyzeMessage({
        text: cleaned,
        inputLanguage: langChoice === 'auto' ? undefined : langChoice,
        explanationLanguage: explainChoice,
        scanType: 'message',
        saveToHistory: false,
      });
      setResult(res.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setAnalyzing(false);
    }
  };

  // Seamless handoff from Landing Page interactive live demo.
  useEffect(() => {
    if (presetConsumedRef.current) return;
    const st = location.state as AnalyzerLocationState | null;
    if (st?.presetText && st.presetText.trim().length >= 5) {
      presetConsumedRef.current = true;
      setText(st.presetText);
      const pLang = st.presetLang ?? 'auto';
      setInputLang(pLang);
      void runAnalysisText(st.presetText, pLang, lang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  const handleAnalyze = () => {
    void runAnalysisText(text);
  };

  const handleSave = async () => {
    if (!result || !user) return;
    setSaving(true);
    try {
      await api.saveHistoryItem({
        scanType: 'message',
        title: text.trim().slice(0, 64),
        inputText: text.trim(),
        result,
      });
      setSaved(true);
      showToast(t.analyzer.savedMsg, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    } finally {
      setSaving(false);
    }
  };

  const filteredExamples = examples.filter(
    (e) => e.category === exampleTab && (langFilter === 'all' || e.language === langFilter)
  );

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.analyzer.title}
        </h1>
        <p className="mt-1 text-sm text-[#B8C7CC]">{t.analyzer.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Input Form */}
        <div className="lg:col-span-8 bg-[#1C2B32] border border-[#30434A] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.28)] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label htmlFor="scam-input" className="text-sm font-semibold text-white">
              {t.analyzer.inputLabel}
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-xs text-[#B8C7CC]">
                <span>{t.analyzer.inputLang}:</span>
                <select
                  value={inputLang}
                  onChange={(e) => setInputLang(e.target.value as LangCode | 'auto')}
                  className="px-2.5 py-1.5 text-xs bg-[#17232B] border border-[#30434A] rounded-md font-medium text-white focus:border-[#00C897] focus:outline-none"
                >
                  <option value="auto">{t.analyzer.autoDetect}</option>
                  <option value="en">English</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </select>
              </label>

              <label className="flex items-center gap-2 text-xs text-[#B8C7CC]">
                <span>{t.analyzer.explainLang}:</span>
                <select
                  value={explainLang}
                  onChange={(e) => setExplainLang(e.target.value as LangCode)}
                  className="px-2.5 py-1.5 text-xs bg-[#17232B] border border-[#30434A] rounded-md font-medium text-white focus:border-[#00C897] focus:outline-none"
                >
                  <option value="en">English</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </select>
              </label>
            </div>
          </div>

          <textarea
            id="scam-input"
            rows={8}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setSelectedExampleId(null);
              if (error) setError('');
            }}
            placeholder={t.analyzer.inputPlaceholder}
            className="w-full p-4 text-sm text-white bg-[#17232B] border border-[#30434A] rounded-xl focus:outline-none focus:border-[#00C897] focus:bg-[#17232B] transition-colors resize-y leading-relaxed"
          />

          {error && (
            <p role="alert" className="text-sm text-[#F87171]">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={analyzing}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-all duration-200 shadow-[0_0_20px_rgba(0,168,120,0.22)] cursor-pointer disabled:opacity-60"
            >
              {analyzing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span>{analyzing ? t.analyzer.analyzing : t.analyzer.analyzeBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setText('');
                setSelectedExampleId(null);
                setResult(null);
                setError('');
                setSaved(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#30434A] text-[#B8C7CC] hover:text-white hover:bg-[#17232B] transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.analyzer.clearBtn}</span>
            </button>

            <span className="ml-auto text-xs text-[#B8C7CC] font-mono tabular-nums">
              {text.length} / 4000
            </span>
          </div>
        </div>

        {/* One-click Demo Prompt Library */}
        <aside className="lg:col-span-4 bg-[#1C2B32] border border-[#30434A] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.28)] p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-white">{t.analyzer.examplesTitle}</h2>
            <span className="font-mono text-[11px] text-[#A7F3D0] tabular-nums">
              {filteredExamples.length}
            </span>
          </div>
          <p className="text-xs text-[#B8C7CC] mt-0.5 mb-3">{t.analyzer.fictionalTag}</p>

          <div className="flex items-center gap-1 p-1 bg-[#17232B] rounded-lg mb-2.5">
            <button
              type="button"
              onClick={() => setExampleTab('scam')}
              className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                exampleTab === 'scam'
                  ? 'bg-[#00A878] text-[#101820]'
                  : 'text-[#B8C7CC] hover:text-white'
              }`}
            >
              {t.analyzer.scamExamples}
            </button>
            <button
              type="button"
              onClick={() => setExampleTab('legitimate')}
              className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                exampleTab === 'legitimate'
                  ? 'bg-[#00A878] text-[#101820]'
                  : 'text-[#B8C7CC] hover:text-white'
              }`}
            >
              {t.analyzer.legitExamples}
            </button>
          </div>

          {/* Language filter segmented control */}
          <div className="flex items-center gap-1 mb-3">
            {(
              [
                { code: 'all', label: 'All' },
                { code: 'en', label: 'EN' },
                { code: 'ta', label: 'TA' },
                { code: 'hi', label: 'HI' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLangFilter(opt.code)}
                className={`flex-1 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer ${
                  langFilter === opt.code
                    ? 'bg-[#17232B] border-[#00C897] text-[#A7F3D0]'
                    : 'bg-transparent border-[#30434A] text-[#8FA2A9] hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
            {filteredExamples.length > 0 ? (
              filteredExamples.map((ex) => {
                const isSelected = selectedExampleId === ex.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      setText(ex.text);
                      setInputLang(ex.language);
                      setSelectedExampleId(ex.id);
                      setResult(null);
                      setSaved(false);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#17232B] border-[#00C897]'
                        : 'border-[#30434A] hover:border-[#00A878]/60 hover:bg-[#17232B]/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-white truncate">{ex.label}</p>
                      <span className="font-mono text-[10px] text-[#A7F3D0] shrink-0">
                        {ex.language.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#8FA2A9] mt-0.5">{ex.scamType}</p>
                    <p className="text-[11px] text-[#B8C7CC]/80 mt-1.5 line-clamp-2 leading-relaxed">
                      “{ex.text}”
                    </p>
                  </button>
                );
              })
            ) : (
              <p className="text-xs text-[#8FA2A9] py-6 text-center">
                No prompts match this language filter.
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* Result Display */}
      {result && (
        <div className="animate-fade-up">
          <AnalysisResultCard
            result={result}
            onSave={handleSave}
            saving={saving}
            saved={saved}
            canSave={Boolean(user)}
            saveHint={t.analyzer.signInToSave}
          />
        </div>
      )}
    </div>
  );
}
