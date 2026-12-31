import { useMemo, useState } from 'react';
import { Highlighter, Info, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import type { HighlightCategory, HighlightedPhrase } from '../types';

interface CategoryStyle {
  dot: string;
  mark: string;
  activeRing: string;
  badgeText: string;
  borderLeft: string;
  panelBg: string;
}

const CATEGORY_STYLES: Record<HighlightCategory, CategoryStyle> = {
  high_risk: {
    dot: 'bg-[#EF4444]',
    mark: 'bg-[#EF4444]/25 border-b-2 border-[#EF4444] text-[#FEE2E2] hover:bg-[#EF4444]/35',
    activeRing: 'ring-2 ring-[#EF4444] bg-[#EF4444]/40',
    badgeText: 'text-[#FCA5A5]',
    borderLeft: 'border-l-[#EF4444]',
    panelBg: 'bg-[#EF4444]/10 border-[#EF4444]/35',
  },
  urgency: {
    dot: 'bg-[#F97316]',
    mark: 'bg-[#F97316]/25 border-b-2 border-[#F97316] text-[#FFEDD5] hover:bg-[#F97316]/35',
    activeRing: 'ring-2 ring-[#F97316] bg-[#F97316]/40',
    badgeText: 'text-[#FDBA74]',
    borderLeft: 'border-l-[#F97316]',
    panelBg: 'bg-[#F97316]/10 border-[#F97316]/35',
  },
  sensitive_info: {
    dot: 'bg-[#EAB308]',
    mark: 'bg-[#EAB308]/25 border-b-2 border-[#EAB308] text-[#FEF9C3] hover:bg-[#EAB308]/35',
    activeRing: 'ring-2 ring-[#EAB308] bg-[#EAB308]/40',
    badgeText: 'text-[#FDE047]',
    borderLeft: 'border-l-[#EAB308]',
    panelBg: 'bg-[#EAB308]/10 border-[#EAB308]/35',
  },
};

export function SuspiciousPhraseHighlighter({
  originalText,
  phrases,
}: {
  originalText: string;
  phrases: HighlightedPhrase[];
}) {
  const { t } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(
    phrases.length > 0 ? phrases[0].id : null
  );

  const categoryLabels: Record<HighlightCategory, string> = {
    high_risk: t.result.highlightHighRisk,
    urgency: t.result.highlightUrgency,
    sensitive_info: t.result.highlightSensitive,
  };

  // Validate and sort non-overlapping spans against exact character bounds of originalText.
  const safeSpans = useMemo(() => {
    const valid = phrases
      .filter(
        (p) =>
          typeof p.start === 'number' &&
          typeof p.end === 'number' &&
          p.start >= 0 &&
          p.end > p.start &&
          p.end <= originalText.length
      )
      .sort((a, b) => a.start - b.start);

    const nonOverlapping: HighlightedPhrase[] = [];
    let cursor = 0;
    for (const p of valid) {
      if (p.start >= cursor) {
        nonOverlapping.push(p);
        cursor = p.end;
      }
    }
    return nonOverlapping;
  }, [originalText, phrases]);

  const counts = useMemo(() => {
    const c: Record<HighlightCategory, number> = {
      high_risk: 0,
      urgency: 0,
      sensitive_info: 0,
    };
    for (const p of safeSpans) {
      c[p.category] = (c[p.category] || 0) + 1;
    }
    return c;
  }, [safeSpans]);

  const activePhrase =
    safeSpans.find((p) => p.id === selectedId) || null;

  // Slice original message strictly into safe React nodes (no dangerouslySetInnerHTML).
  const renderedSegments = useMemo(() => {
    const nodes: Array<
      | { kind: 'text'; key: string; value: string }
      | { kind: 'mark'; key: string; phrase: HighlightedPhrase; value: string }
    > = [];
    let cursor = 0;
    for (const p of safeSpans) {
      if (p.start > cursor) {
        nodes.push({
          kind: 'text',
          key: `txt-${cursor}-${p.start}`,
          value: originalText.slice(cursor, p.start),
        });
      }
      nodes.push({
        kind: 'mark',
        key: p.id,
        phrase: p,
        value: originalText.slice(p.start, p.end),
      });
      cursor = p.end;
    }
    if (cursor < originalText.length) {
      nodes.push({
        kind: 'text',
        key: `txt-${cursor}-${originalText.length}`,
        value: originalText.slice(cursor),
      });
    }
    return nodes;
  }, [originalText, safeSpans]);

  return (
    <section
      aria-labelledby="phrase-highlighter-heading"
      className="rounded-xl bg-[#101820]/70 border border-[#30434A] overflow-hidden"
    >
      {/* Header & Legend */}
      <div className="px-4 sm:px-5 py-4 border-b border-[#30434A] space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#00A878]/15 border border-[#00A878]/35 flex items-center justify-center text-[#00C897] shrink-0">
            <Highlighter className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3
              id="phrase-highlighter-heading"
              className="font-display text-base font-bold text-white"
            >
              {t.result.highlighterTitle}
            </h3>
            <p className="text-xs text-[#B8C7CC] mt-0.5 leading-relaxed">
              {t.result.highlighterSubtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          {(['high_risk', 'urgency', 'sensitive_info'] as HighlightCategory[]).map((cat) => {
            const st = CATEGORY_STYLES[cat];
            return (
              <div key={cat} className="inline-flex items-center gap-2 text-[#B8C7CC]">
                <span className={`w-2.5 h-2.5 rounded-sm ${st.dot}`} aria-hidden="true" />
                <span>{categoryLabels[cat]}</span>
                <span className="font-mono text-white font-semibold tabular-nums">
                  ({counts[cat]})
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Verbatim Original Message with Clickable Highlights */}
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#8FA2A9]">
            {t.result.originalMessageLabel}
          </p>
          <div className="rounded-lg bg-[#17232B] border border-[#30434A] p-4 text-sm text-white/95 leading-7 whitespace-pre-wrap break-words font-sans">
            {renderedSegments.map((seg) => {
              if (seg.kind === 'text') {
                return <span key={seg.key}>{seg.value}</span>;
              }
              const st = CATEGORY_STYLES[seg.phrase.category];
              const isSelected = activePhrase?.id === seg.phrase.id;
              return (
                <button
                  key={seg.key}
                  type="button"
                  onClick={() => setSelectedId(seg.phrase.id)}
                  aria-pressed={isSelected}
                  title={seg.phrase.label}
                  className={`inline text-left font-medium rounded px-1 py-0.5 mx-0.5 transition-all cursor-pointer align-baseline focus:outline-none focus:ring-2 focus:ring-white/80 ${st.mark} ${
                    isSelected ? st.activeRing : ''
                  }`}
                >
                  {seg.value}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Phrase Explanation Box */}
        {safeSpans.length > 0 ? (
          activePhrase ? (
            <div
              role="region"
              aria-live="polite"
              className={`rounded-lg border p-4 space-y-1.5 ${CATEGORY_STYLES[activePhrase.category].panelBg}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className={CATEGORY_STYLES[activePhrase.category].badgeText}>
                      {categoryLabels[activePhrase.category]}
                    </span>
                    <span className="text-[#8FA2A9]" aria-hidden="true">·</span>
                    <span className="text-white">{activePhrase.label}</span>
                  </div>
                  <p className="font-mono text-xs text-white/95 break-words pt-0.5">
                    “{activePhrase.text}”
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label={t.result.clearSelection}
                  className="p-1 rounded-md text-[#B8C7CC] hover:text-white hover:bg-[#101820]/50 cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs text-[#E2E8F0] leading-relaxed pt-1">
                {activePhrase.explanation}
              </p>
              {activePhrase.context_note && (
                <p className="text-xs text-[#A7F3D0] leading-relaxed pt-1">
                  {activePhrase.context_note}
                </p>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-[#B8C7CC] bg-[#17232B] border border-[#30434A] rounded-lg px-3.5 py-2.5">
              <Info className="w-4 h-4 text-[#00C897] shrink-0" />
              <span>{t.result.clickPhraseHint}</span>
            </div>
          )
        ) : (
          <div className="flex items-start gap-2 text-xs text-[#B8C7CC] bg-[#17232B] border border-[#30434A] rounded-lg px-3.5 py-2.5">
            <Info className="w-4 h-4 text-[#00C897] shrink-0 mt-0.5" />
            <span>{t.result.noPhrasesDetected}</span>
          </div>
        )}

        {/* Separate List of Detected Phrases & Explanations */}
        {safeSpans.length > 0 && (
          <div className="space-y-2.5 pt-1">
            <h4 className="text-xs font-semibold text-[#B8C7CC]">
              {t.result.detectedPhrasesListTitle}
            </h4>
            <ul className="space-y-2">
              {safeSpans.map((p) => {
                const st = CATEGORY_STYLES[p.category];
                const isSelected = activePhrase?.id === p.id;
                return (
                  <li key={`list-${p.id}`}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1C2B32] border-[#00C897]/70'
                          : 'bg-[#17232B] border-[#30434A] hover:border-[#00A878]/50 hover:bg-[#1C2B32]/80'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-white break-words">
                          <span className={`w-2 h-2 rounded-sm shrink-0 ${st.dot}`} aria-hidden="true" />
                          <span>“{p.text}”</span>
                        </span>
                        <span className={`text-[11px] font-semibold shrink-0 ${st.badgeText}`}>
                          {categoryLabels[p.category]}
                        </span>
                      </div>
                      <p className="text-xs text-[#B8C7CC] leading-relaxed pl-4">{p.explanation}</p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <p className="text-[11px] text-[#8FA2A9] leading-relaxed pt-1 border-t border-[#30434A]/60">
          {t.result.contextCautionNote}
        </p>
      </div>
    </section>
  );
}
