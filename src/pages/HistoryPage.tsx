import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Eye, Search, Trash2, X } from 'lucide-react';
import { AnalysisResultCard } from '../components/AnalysisResultCard';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { AnalysisResult, ScanRecord } from '../types';

export function HistoryPage() {
  const { t, user, showToast, enterDemoMode } = useApp();

  const [items, setItems] = useState<ScanRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<'ALL' | 'HIGH' | 'MEDIUM' | 'LOW'>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [confirmClear, setConfirmClear] = useState(false);
  const [activeRecord, setActiveRecord] = useState<ScanRecord | null>(null);

  const loadHistory = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await api.getHistory();
      setItems(res.items);
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    } finally {
      setLoading(false);
    }
  }, [user, showToast, t.common.error]);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (riskFilter !== 'ALL' && item.risk_level !== riskFilter) return false;
      if (typeFilter !== 'ALL' && item.scan_type !== typeFilter) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.summary.toLowerCase().includes(q) &&
        !item.input_text.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, search, riskFilter, typeFilter]);

  const handleDelete = async (id: string) => {
    try {
      await api.deleteHistoryItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      if (activeRecord?.id === id) setActiveRecord(null);
      showToast('Record deleted.', 'info');
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    }
  };

  const handleClearAll = async () => {
    try {
      await api.clearHistory();
      setItems([]);
      setConfirmClear(false);
      setActiveRecord(null);
      showToast('All scan history cleared.', 'info');
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    }
  };

  const toAnalysisResult = (rec: ScanRecord): AnalysisResult => ({
    risk_score: rec.risk_score,
    risk_level: rec.risk_level,
    confidence:
      rec.confidence === 'High' || rec.confidence === 'Low' ? rec.confidence : 'Medium',
    engine_mode: rec.engine_mode === 'gemini_ai' ? 'gemini_ai' : 'rule_fallback',
    summary: rec.summary,
    detected_indicators: rec.detected_indicators,
    emotional_tactics: rec.emotional_tactics || [],
    warning_signs: rec.warning_signs,
    recommendation: rec.recommendation,
    risk_breakdown: rec.risk_breakdown,
    analyzed_text: rec.scan_type === 'payment_context' ? undefined : rec.input_text,
    highlighted_phrases: rec.highlighted_phrases,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t.history.title}
          </h1>
          <p className="mt-1 text-sm text-[#B8C7CC]">{t.history.subtitle}</p>
        </div>

        {user && items.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            {confirmClear ? (
              <>
                <button
                  type="button"
                  onClick={() => void handleClearAll()}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#EF4444] text-white hover:bg-[#DC2626] cursor-pointer"
                >
                  {t.history.confirmClear}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-[#B8C7CC] cursor-pointer"
                >
                  {t.history.cancel}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#EF4444]/40 bg-[#17232B] text-[#F87171] hover:bg-[#EF4444]/12 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.history.clearAll}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {!user ? (
        <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-8 text-center space-y-4">
          <Clock className="w-10 h-10 text-[#B8C7CC] mx-auto" />
          <p className="text-sm text-[#B8C7CC]">{t.common.signInPrompt}</p>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => void enterDemoMode()}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] cursor-pointer"
            >
              {t.auth.demoBtn}
            </button>
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold rounded-lg border border-[#30434A] text-white hover:bg-[#17232B]"
            >
              {t.nav.signIn}
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Filter Bar */}
          <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-4 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#B8C7CC] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.history.searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 text-sm border border-[#30434A] rounded-lg focus:outline-none focus:border-[#00C897]"
              />
            </div>

            <select
              value={riskFilter}
              onChange={(e) =>
                setRiskFilter(e.target.value as 'ALL' | 'HIGH' | 'MEDIUM' | 'LOW')
              }
              className="px-3 py-2 text-sm border border-[#30434A] rounded-lg bg-[#17232B]"
            >
              <option value="ALL">{t.history.allRisks}</option>
              <option value="HIGH">{t.result.riskHigh}</option>
              <option value="MEDIUM">{t.result.riskMedium}</option>
              <option value="LOW">{t.result.riskLow}</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-[#30434A] rounded-lg bg-[#17232B]"
            >
              <option value="ALL">{t.history.allTypes}</option>
              <option value="message">Message</option>
              <option value="screenshot">Screenshot</option>
              <option value="payment_context">Payment Context</option>
              <option value="emotion">Emotion Check</option>
            </select>
          </div>

          {/* Records Table */}
          <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] overflow-hidden">
            {loading ? (
              <p className="text-sm text-[#B8C7CC] p-8 text-center">{t.common.loading}</p>
            ) : filtered.length === 0 ? (
              <p className="text-sm text-[#B8C7CC] p-8 text-center">{t.history.empty}</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-[#B8C7CC] bg-[#17232B] border-b border-[#30434A]">
                      <th className="py-3 px-4 font-medium">{t.history.dateCol}</th>
                      <th className="py-3 px-3 font-medium">{t.history.typeCol}</th>
                      <th className="py-3 px-3 font-medium">{t.history.summaryCol}</th>
                      <th className="py-3 px-3 font-medium text-right">{t.history.scoreCol}</th>
                      <th className="py-3 px-3 font-medium">{t.history.levelCol}</th>
                      <th className="py-3 px-4 font-medium text-right">{t.history.actionsCol}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#30434A]/60">
                    {filtered.map((rec) => (
                      <tr key={rec.id} className="hover:bg-[#17232B]/70">
                        <td className="py-3 px-4 whitespace-nowrap text-xs text-[#B8C7CC] tabular-nums">
                          {new Date(rec.created_at).toLocaleString()}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-xs text-[#B8C7CC]">
                          {rec.scan_type.replace('_', ' ')}
                        </td>
                        <td className="py-3 px-3 max-w-xs">
                          <p className="font-medium text-white truncate">{rec.title}</p>
                          <p className="text-xs text-[#B8C7CC] truncate">{rec.summary}</p>
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-semibold text-white tabular-nums">
                          {rec.risk_score}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-xs font-semibold">
                          <span
                            className={
                              rec.risk_level === 'HIGH'
                                ? 'text-[#F87171]'
                                : rec.risk_level === 'MEDIUM'
                                  ? 'text-[#FBBF24]'
                                  : 'text-[#4ADE80]'
                            }
                          >
                            {rec.risk_level}
                          </span>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setActiveRecord(rec)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#A7F3D0] hover:underline cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{t.history.viewDetails}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDelete(rec.id)}
                              className="text-xs text-[#B8C7CC] hover:text-[#F87171] cursor-pointer"
                              aria-label={t.history.deleteBtn}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {/* Detail Modal */}
      {activeRecord && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setActiveRecord(null)}
        >
          <div
            className="bg-[#101820] border border-[#30434A] rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  {activeRecord.title}
                </h2>
                <p className="text-xs text-[#B8C7CC]">
                  {new Date(activeRecord.created_at).toLocaleString()} ·{' '}
                  {activeRecord.scan_type.replace('_', ' ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveRecord(null)}
                aria-label={t.history.close}
                className="p-1.5 rounded-lg text-[#B8C7CC] hover:bg-[#30434A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#1C2B32] border border-[#30434A] rounded-lg p-4 text-xs font-mono text-[#B8C7CC] whitespace-pre-wrap">
              {activeRecord.input_text}
            </div>

            <AnalysisResultCard result={toAnalysisResult(activeRecord)} />
          </div>
        </div>
      )}
    </div>
  );
}
