import React, { useState } from 'react';
import {
  ArrowRight,
  FileText,
  ScrollText,
  ShieldAlert,
  CircleDollarSign,
  Database,
  MessageSquareText,
  GitCompareArrows,
  HelpCircle,
  Check,
} from 'lucide-react';
import type { SampleDocument } from '../types/gotcha';

interface LandingViewProps {
  onStartAnalyze: (tab?: 'pdf' | 'text' | 'permissions' | 'compare') => void;
  onExploreFeatures: () => void;
  onLoadSampleAndAnalyze: (doc: SampleDocument) => void;
  samples: SampleDocument[];
}

const FEATURES = [
  {
    icon: FileText,
    title: 'PDF Contract Analyzer',
    description:
      'Upload multi-page rental, employment, or service PDFs. Page-referenced clauses are extracted in memory and paired with plain-English explanations.',
    tab: 'pdf' as const,
    span: 'lg:col-span-2',
  },
  {
    icon: ScrollText,
    title: 'Terms & Conditions Summarizer',
    description:
      'Paste lengthy terms or privacy policies to receive a structured 10-part summary covering purpose, renewals, refunds, restrictions, and exceptions.',
    tab: 'text' as const,
    span: 'lg:col-span-1',
  },
  {
    icon: CircleDollarSign,
    title: 'Hidden Cost Detector',
    description:
      'Surfaces free-trial conversions, automatic renewals, cancellation charges, late fees, and processing costs with conservative monthly and yearly estimates.',
    tab: 'text' as const,
    span: 'lg:col-span-1',
  },
  {
    icon: Database,
    title: 'Personal Data Awareness Map',
    description:
      'Maps eight personal data categories—location, email, contacts, device, ID, usage, financial, and third-party sharing—clearly separating mentioned from absent terms.',
    tab: 'text' as const,
    span: 'lg:col-span-2',
  },
  {
    icon: ShieldAlert,
    title: 'Digital Decision Assistant',
    description:
      'Paste app permission prompts, free-trial banners, or checkout return policies to understand what the wording generally permits and what to verify.',
    tab: 'permissions' as const,
    span: 'lg:col-span-1',
  },
  {
    icon: MessageSquareText,
    title: 'Ask GOTCHA',
    description:
      'Ask direct questions about your document and read answers backed strictly by verbatim source clauses—or clear notice when the text lacks an answer.',
    tab: 'text' as const,
    span: 'lg:col-span-1',
  },
  {
    icon: GitCompareArrows,
    title: 'Risk Comparison Mode',
    description:
      'Place two offers or agreements side-by-side across price, renewal, cancellation, refunds, fees, data collection, and key contractual differences.',
    tab: 'compare' as const,
    span: 'lg:col-span-1',
  },
];

const STEPS = [
  {
    num: '01.',
    title: 'Upload or paste information',
    body: 'Drop a PDF agreement, paste lengthy terms, check an app permission prompt, or load two offers side-by-side.',
  },
  {
    num: '02.',
    title: 'Structured analysis runs',
    body: 'Text is segmented with page references while cost and privacy detectors run alongside Gemini clause extraction.',
  },
  {
    num: '03.',
    title: 'Review verified evidence',
    body: 'Every important finding shows the exact original sentence, plain-English meaning, and why it matters.',
  },
  {
    num: '04.',
    title: 'Understand what to ask next',
    body: 'Explore possible consequences, ask follow-up questions grounded in the document, and check tailored questions before agreeing.',
  },
];

export const LandingView: React.FC<LandingViewProps> = ({
  onStartAnalyze,
  onExploreFeatures,
  onLoadSampleAndAnalyze,
  samples,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [prismImgFailed, setPrismImgFailed] = useState(false);

  return (
    <div id="home" className="animate-gotcha-enter">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/70">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm font-medium text-violet-300">
              Evidence-based document &amp; decision awareness
            </p>
            <h1
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
              style={{ textWrap: 'balance' }}
            >
              Don&apos;t Just Click. Understand Before You Agree.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Your AI-powered digital decision awareness assistant. Understand hidden conditions,
              unexpected costs, and privacy implications before making digital decisions.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onStartAnalyze('pdf')}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <span>Analyse a Document</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onExploreFeatures}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-700/80 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                Explore Features
              </button>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-slate-400">
              Informational assistant only · Not legal or financial advice · Uploaded documents are
              processed in memory and never stored permanently.
            </p>
          </div>

          <div className="relative flex min-h-[280px] items-stretch lg:col-span-6 lg:min-h-[420px]">
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0A0F1F]">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_document_lens_1798530816110.jpg"
                  alt="Translucent dark glass contract pages illuminated by a soft violet light beam"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] w-full flex-col justify-between bg-gradient-to-br from-[#10172A] via-[#0B1022] to-[#171235] p-8">
                  <div className="space-y-2.5">
                    <div className="h-2.5 w-32 rounded bg-violet-500/40" />
                    <div className="h-2 w-full rounded bg-slate-700/50" />
                    <div className="h-2 w-4/5 rounded bg-slate-700/40" />
                  </div>
                  <div className="rounded-xl border border-violet-500/30 bg-[#0A0F1F]/90 p-5">
                    <p className="text-xs font-medium text-violet-300">Sample Clause Highlight</p>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-slate-200">
                      &ldquo;Unless cancelled 48 hours prior, your trial converts automatically to
                      $19.99/month.&rdquo;
                    </p>
                  </div>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B16]/70 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/60 bg-[#070B16]/80 px-4 py-3 backdrop-blur-md">
                <div className="text-xs text-slate-300">
                  <span className="font-semibold text-white">Every finding cites the source.</span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>Original clause, plain meaning, why it matters</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Try with a fictional sample strip */}
      {samples.length > 0 && (
        <section className="border-b border-slate-800/70 bg-[#0A0F1F]/60">
          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-sm font-semibold text-white">Try a fictional sample document</h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Test the full analysis pipeline immediately without uploading personal records.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {samples.slice(0, 3).map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => onLoadSampleAndAnalyze(sample)}
                    className="cursor-pointer whitespace-nowrap rounded-lg border border-slate-700/80 bg-[#10172A] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-500/60 hover:text-white"
                  >
                    {sample.title.split('—')[0].trim()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Core Capabilities Section */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built to expose what fine print leaves unclear
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Rather than giving a vague summary or labelling a contract safe, GOTCHA breaks down the
            exact clauses, financial terms, and privacy conditions so you can decide for yourself.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <button
                key={feature.title}
                type="button"
                onClick={() => onStartAnalyze(feature.tab)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#10172A]/80 p-7 text-left transition-all hover:border-violet-500/50 hover:bg-[#131B31] ${feature.span}`}
              >
                <div>
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/12 text-violet-300 transition-colors group-hover:bg-violet-500/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {feature.description}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 transition-transform group-hover:translate-x-0.5">
                  <span>Open tool</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-slate-800/70 bg-[#0A0F1F]/50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How GOTCHA works
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Four transparent steps from raw wording to evidence-backed clarity.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.num} className="border-t border-slate-700/80 pt-5">
                <span className="font-mono text-xs font-semibold text-violet-400">{step.num}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Responsible Design */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0A0F1F] lg:col-span-5">
            {!prismImgFailed ? (
              <img
                src="/src/assets/images/privacy_glass_prism_1798530815618.jpg"
                alt="Dark obsidian glass prism refracting soft violet light bands"
                referrerPolicy="no-referrer"
                onError={() => setPrismImgFailed(true)}
                className="h-full min-h-[260px] w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[260px] items-center justify-center bg-gradient-to-br from-[#10172A] to-[#1A1338] p-8">
                <HelpCircle className="h-14 w-14 text-violet-400/60" />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white">
              Evidence first. Honesty when information is missing.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Many digital agreements bury critical renewal rules, cancellation penalties, and data
              sharing clauses inside dense paragraphs. GOTCHA pairs deterministic cost and privacy
              detectors with server-side Gemini analysis, then programmatically checks that quoted
              clauses genuinely appear in the text you supplied.
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-3.5 text-sm text-slate-300 sm:grid-cols-2">
              {[
                'Quotes verified against supplied text',
                'Never fabricates missing prices or fees',
                'Flags ambiguous or open-ended wording',
                'Separates source facts from explanations',
                'Never claims to inspect live device apps',
                'Processed in memory without permanent storage',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onStartAnalyze('pdf')}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500"
              >
                <span>Open Analysis Workspace</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800/80 bg-[#050811]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <span className="font-display text-sm font-bold text-white">GOTCHA</span>
            <span className="mx-2 text-slate-700" aria-hidden="true">
              ·
            </span>
            <span>Don&apos;t Just Click. Understand Before You Agree.</span>
          </div>
          <p className="max-w-xl sm:text-right">
            Informational awareness tool only — not legal or financial advice. Avoid uploading
            highly sensitive personal identification documents.
          </p>
        </div>
      </footer>
    </div>
  );
};
