import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  Globe,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { LanguageSelector } from '../components/LanguageSelector';
import { LandingLiveDemo } from '../components/LandingLiveDemo';
import { SentinelLogo } from '../components/Logo';
import { useApp } from '../contexts/AppContext';

const HERO_IMG = '/src/assets/images/hero_emerald_shield_1798603623207.jpg';
const DEVICE_IMG = '/src/assets/images/fintech_emerald_device_1798603622324.jpg';

const FEATURE_ICONS = [Sparkles, SlidersHorizontal, Brain, Globe, Users];

export function LandingPage() {
  const { t, user, enterDemoMode, showToast } = useApp();
  const navigate = useNavigate();
  const [heroImgError, setHeroImgError] = useState(false);
  const [deviceImgError, setDeviceImgError] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const handleDemo = async () => {
    setDemoLoading(true);
    try {
      await enterDemoMode();
      navigate('/dashboard');
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#101820] text-white">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#101820]/90 backdrop-blur-md border-b border-[#30434A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <Link to="/" className="shrink-0">
            <SentinelLogo dark size={30} />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8C7CC]">
            <a href="#live-demo" className="hover:text-[#A7F3D0] transition-colors whitespace-nowrap shrink-0">
              {t.nav.analyzer}
            </a>
            <a href="#features" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              {t.nav.features}
            </a>
            <a href="#how-it-works" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              {t.nav.howItWorks}
            </a>
            <a href="#safety" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              {t.nav.safety}
            </a>
            <Link to="/dashboard" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              {t.nav.dashboard}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <LanguageSelector compact />
            <Link
              to={user ? '/dashboard' : '/login'}
              className="hidden sm:inline-flex items-center px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-white hover:border-[#00A878]/60 hover:bg-[#1C2B32] transition-colors whitespace-nowrap shrink-0"
            >
              {user ? t.nav.dashboard : t.nav.signIn}
            </Link>
            <Link
              to="/analyzer"
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors shadow-[0_0_20px_rgba(0,168,120,0.22)] whitespace-nowrap shrink-0"
            >
              {t.nav.analyzer}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#101820] border-b border-[#30434A] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-sentinel-grid opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-emerald-ambient"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center animate-fade-up">
              <p className="text-xs font-semibold text-[#A7F3D0] tracking-wide mb-4">
                English · தமிழ் · हिन्दी
              </p>
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
              >
                {t.landing.heroTitle}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#B8C7CC] leading-relaxed max-w-xl">
                {t.landing.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/analyzer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-all duration-200 shadow-[0_0_28px_rgba(0,168,120,0.3)] hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>{t.landing.ctaScan}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#live-demo"
                  className="inline-flex items-center px-5 py-3 text-sm font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-white hover:bg-[#1C2B32] hover:border-[#00A878]/60 transition-colors whitespace-nowrap"
                >
                  {t.landing.ctaExplore}
                </a>
                <button
                  type="button"
                  onClick={handleDemo}
                  disabled={demoLoading}
                  className="inline-flex items-center px-4 py-3 text-sm font-semibold text-[#A7F3D0] hover:text-white underline underline-offset-4 decoration-[#00A878] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                >
                  {demoLoading ? t.common.loading : t.landing.tryDemo}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-stretch relative">
              {/* Refined ambient emerald lighting around the shield card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(0,168,120,0.28),transparent_68%)] blur-2xl"
              />
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#00A878]/40 bg-[#17232B] shadow-[0_20px_56px_rgba(0,0,0,0.45),0_0_48px_rgba(0,168,120,0.18)] min-h-[290px] sm:min-h-[360px]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMG}
                    alt="Sculpted matte obsidian cybersecurity shield with subtle emerald green lighting"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <ShieldCheck className="w-16 h-16 text-[#00C897] mb-4" />
                    <p className="font-display text-lg font-semibold text-white">
                      {t.brand}
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101820]/65 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Grounded Product Highlights Strip (real capabilities only) */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-[#30434A]/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '06', label: 'Explainable Risk Factors' },
              { value: '21', label: 'Multilingual Demo Prompts' },
              { value: '03', label: 'Supported Scripts (EN · TA · HI)' },
              { value: '07', label: 'Pre-Payment Safety Checks' },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#00C897] tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-[#B8C7CC] leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Interactive Demo Section */}
      <LandingLiveDemo />

      {/* Capabilities Band */}
      <section id="features" className="bg-[#17232B] border-b border-[#30434A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t.landing.featuresTitle}
            </h2>
            <p className="mt-3 text-base text-[#B8C7CC] leading-relaxed">
              {t.landing.featuresSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {t.landing.featureList.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
              return (
                <div
                  key={feat.title}
                  className={`${spanClass} group bg-[#1C2B32] border border-[#30434A] rounded-2xl p-6 flex flex-col justify-between shadow-[0_8px_24px_rgba(0,0,0,0.22)] hover:border-[#00C897]/60 hover:-translate-y-0.5 transition-all duration-200`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#00A878]/15 border border-[#00A878]/35 flex items-center justify-center text-[#00C897] group-hover:bg-[#00A878]/25 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-[#8FA2A9] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#B8C7CC] leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-[#101820] border-b border-[#30434A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-8">
                {t.landing.howTitle}
              </h2>

              <div className="divide-y divide-[#30434A]">
                {t.landing.steps.map((step) => (
                  <div key={step.num} className="py-5 first:pt-0 last:pb-0 flex gap-5">
                    <span className="font-mono text-sm font-semibold text-[#00C897] tabular-nums shrink-0 mt-0.5">
                      {step.num}.
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#B8C7CC] leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex items-stretch">
              <div className="w-full rounded-2xl overflow-hidden border border-[#30434A] bg-[#1C2B32] shadow-[0_16px_40px_rgba(0,0,0,0.38)] min-h-[280px]">
                {!deviceImgError ? (
                  <img
                    src={DEVICE_IMG}
                    alt="Matte black smartphone on dark slate beside emerald-edged architectural glass"
                    referrerPolicy="no-referrer"
                    onError={() => setDeviceImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-[#B8C7CC]">
                    <ShieldCheck className="w-12 h-12 text-[#00C897]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Disclaimer */}
      <section id="safety" className="bg-[#17232B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-6">
                {t.landing.benefitsTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {t.landing.benefits.map((b) => (
                  <div key={b.title} className="pt-4 border-t border-[#00A878]/55">
                    <h3 className="font-display text-sm font-semibold text-white">{b.title}</h3>
                    <p className="mt-2 text-sm text-[#B8C7CC] leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#1C2B32] border border-[#00A878]/35 rounded-2xl p-6 shadow-[0_12px_32px_rgba(0,0,0,0.28)]">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#00C897] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {t.landing.disclaimerTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#B8C7CC] leading-relaxed">
                    {t.landing.disclaimerText}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to="/login"
                      className="inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors whitespace-nowrap"
                    >
                      {t.nav.signIn}
                    </Link>
                    <Link
                      to="/explainer"
                      className="inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-white hover:border-[#00C897]/60 hover:bg-[#101820] transition-colors whitespace-nowrap"
                    >
                      {t.nav.explainer}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#30434A] bg-[#101820]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8C7CC]">
          <p>{t.landing.footerCopy}</p>
          <div className="flex items-center gap-5">
            <Link to="/analyzer" className="hover:text-[#A7F3D0] transition-colors">
              {t.nav.analyzer}
            </Link>
            <Link to="/learning" className="hover:text-[#A7F3D0] transition-colors">
              {t.nav.learning}
            </Link>
            <Link to="/profile" className="hover:text-[#A7F3D0] transition-colors">
              {t.nav.privacy}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
