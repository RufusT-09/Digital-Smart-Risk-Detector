import { useEffect, useState } from 'react';
import { Loader2, Search, Trash2 } from 'lucide-react';
import { AnalysisResultCard } from '../components/AnalysisResultCard';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { AnalysisResult, DemoMessage, LangCode } from '../types';

export function AnalyzerPage() {
  const { t, lang, user, showToast } = useApp();

  const [text, setText] = useState('');
  const [inputLang, setInputLang] = useState<LangCode | 'auto'>('auto');
  const [explainLang, setExplainLang] = useState<LangCode>(lang);
  const [examples, setExamples] = useState<DemoMessage[]>([]);
  const [exampleTab, setExampleTab] = useState<'scam' | 'legitimate'>('scam');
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

  const handleAnalyze = async () => {
    const cleaned = text.trim();
    if (cleaned.length < 5) {
      setError('Please enter at least 5 characters to analyze.');
      return;
    }
    setError('');
    setSaved(false);
    setAnalyzing(true);
    try {
      const res = await api.analyzeMessage({
        text: cleaned,
        inputLanguage: inputLang === 'auto' ? undefined : inputLang,
        explanationLanguage: explainLang,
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

  const filteredExamples = examples.filter((e) => e.category === exampleTab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.analyzer.title}
        </h1>
        <p className="mt-1 text-sm text-[#B8C7CC]">{t.analyzer.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Input Form */}
        <div className="lg:col-span-8 bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-4">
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
                  className="px-2.5 py-1.5 text-xs bg-[#1C2B32] border border-[#30434A] rounded-md font-medium text-white"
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
                  className="px-2.5 py-1.5 text-xs bg-[#1C2B32] border border-[#30434A] rounded-md font-medium text-white"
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
            rows={7}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError('');
            }}
            placeholder={t.analyzer.inputPlaceholder}
            className="w-full p-4 text-sm text-white bg-[#17232B] border border-[#30434A] rounded-lg focus:outline-none focus:border-[#00C897] focus:bg-[#17232B] transition-colors resize-y leading-relaxed"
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
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors cursor-pointer disabled:opacity-60"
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
                setResult(null);
                setError('');
                setSaved(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#30434A] text-[#B8C7CC] hover:bg-[#17232B] transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.analyzer.clearBtn}</span>
            </button>

            <span className="ml-auto text-xs text-[#B8C7CC] font-mono tabular-nums">
              {text.length} / 4000
            </span>
          </div>
        </div>

        {/* One-click Demo Examples */}
        <aside className="lg:col-span-4 bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-5">
          <h2 className="text-sm font-semibold text-white">{t.analyzer.examplesTitle}</h2>
          <p className="text-xs text-[#B8C7CC] mt-0.5 mb-3">{t.analyzer.fictionalTag}</p>

          <div className="flex items-center gap-1 p-1 bg-[#17232B] rounded-lg mb-3">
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

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {filteredExamples.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setText(ex.text);
                  setInputLang(ex.language);
                  setResult(null);
                  setSaved(false);
                }}
                className="w-full text-left p-3 rounded-lg border border-[#30434A] hover:border-[#00C897] hover:bg-[#17232B] transition-colors cursor-pointer"
              >
                <p className="text-xs font-semibold text-white">{ex.label}</p>
                <p className="text-[11px] text-[#B8C7CC] mt-0.5">
                  {ex.scamType} · {ex.language.toUpperCase()}
                </p>
              </button>
            ))}
          </div>
        </aside>
      </div>

      {/* Result Display */}
      {result && (
        <AnalysisResultCard
          result={result}
          onSave={handleSave}
          saving={saving}
          saved={saved}
          canSave={Boolean(user)}
          saveHint={t.analyzer.signInToSave}
        />
      )}
    </div>
  );
}
